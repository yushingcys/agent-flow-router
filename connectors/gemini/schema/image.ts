import { z } from "zod";
import {
    type EstimateData,
    type FnUsage,
    type FnUtils,
    type HookLogger,
    type Json,
    type LifecycleOutcome,
    type LifecycleUtils,
    Unit,
    UsageModelKind,
} from "@shared/core";

/**
 * Nano Banana images on the Interactions API, shared by every
 * `gemini#v1/image/*` endpoint: the request fragments, the synchronous
 * create, the token rate card and its quantities
 * (ai.google.dev/gemini-api/docs/image-generation, /docs/pricing and
 * /api/interactions-api, read 2026-12-25). `response_format.delivery` is not
 * offered: Google documents no way to fetch an image delivered by uri.
 */

export const zImagePrompt = z.string().min(1).describe(
    "What to draw. Describe the scene in sentences and put any text the " +
        "image must show in quotes.",
);

export const zImageText = z.object({
    type: z.literal("text"),
    text: z.string().min(1).describe(
        "The instruction: what to change, or how to combine the inputs.",
    ),
}).strict();

export const zPreviousImage = z.string().describe(
    "Id of an earlier interaction of the same model whose image to keep " +
        "editing, instead of sending it again.",
);

const RATIOS = [
    "1:1",
    "2:3",
    "3:2",
    "3:4",
    "4:3",
    "4:5",
    "5:4",
    "9:16",
    "16:9",
    "21:9",
] as const;
export const zRatio = z.enum(RATIOS).describe(
    "Output shape. Follows the input image when omitted, else 1:1.",
);
/** Nano Banana 2.1 also draws panoramas and banners. */
export const zWideRatio = z.enum([...RATIOS, "1:4", "4:1", "1:8", "8:1"])
    .describe("Output shape. Follows the input image when omitted, else 1:1.");

/** The image-only response format; `image_size` prices the hold, so its 1K
 *  default is materialized. */
export const zImageFormat = <
    R extends z.ZodType,
    const S extends readonly [string, ...string[]],
>(ratio: R, sizes: S) =>
    z.object({
        type: z.literal("image").default("image"),
        image_size: z.enum(sizes).describe(
            "Output resolution; larger images use more output tokens.",
        ).default("1K" as never),
        aspect_ratio: ratio.optional(),
        mime_type: z.enum(["image/png", "image/jpeg"]).describe(
            "File format of the image.",
        ).optional(),
    }).strict().prefault({});

export const zThinking = <const L extends readonly [string, ...string[]]>(
    levels: L,
    fallback: string,
) => z.object({
    thinking_level: z.enum(levels).describe(
        `How long the model plans before drawing. Defaults to ${fallback}; ` +
            "high helps dense layouts and long text.",
    ).optional(),
}).strict();

export const zSearchTool = (types: ["web_search", ...string[]]) =>
    z.array(
        z.object({
            type: z.literal("google_search"),
            search_types: z.array(z.enum(types)).min(1).describe(
                "Defaults to web_search.",
            ).optional(),
        }).strict(),
    ).length(1).describe(
        "Ground the image in live Google Search results. Adds $0.014 per " +
            "search the model runs.",
    );

type Rates = { input: number; text: number; image: number };

/** Google's paid-tier rates in dollars per 1M tokens. */
export const imageModel = (rates: Rates) => ({
    kind: UsageModelKind.COMPOSITE,
    components: {
        input_token: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.TOKEN,
            consumes: { credit: "default", amount: rates.input / 1e6 },
            label: "input",
            description: `$${rates.input} per 1M input tokens`,
        },
        text_output_token: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.TOKEN,
            consumes: { credit: "default", amount: rates.text / 1e6 },
            label: "text and thinking output",
            description: `$${rates.text} per 1M text and thinking tokens`,
        },
        image_output_token: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.TOKEN,
            consumes: { credit: "default", amount: rates.image / 1e6 },
            label: "image output",
            description: `$${rates.image} per 1M image output tokens`,
        },
    },
} as const);

/** The same card for the models that can ground in Google Search. */
export const groundedModel = (rates: Rates) => ({
    kind: UsageModelKind.COMPOSITE,
    components: {
        ...imageModel(rates).components,
        search_query: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.014 },
            label: "Google searches",
            description: "$14 per 1,000 Google Search queries",
        },
    },
} as const);

type BoundBody = {
    model: string;
    input: string | { type: string; text?: string }[];
    response_format: { image_size: string };
    tools?: unknown[];
    previous_interaction_id?: string;
};

/**
 * One image at the size's published token count (docs/pricing). Text input is
 * bounded by three bytes per UTF-16 unit, and images, videos or a previous
 * interaction by the model's input limit. ponytail: thinking tokens are not
 * held and a grounded request holds one search; the run settles on Google's
 * usage.
 */
export const estimateImage = (
    { data }: {
        data: Omit<EstimateData, "input"> & { input: { body: BoundBody } };
    },
): FnUsage => {
    const body = data.input.body;
    const pro = body.model === "gemini-3-pro-image";
    const TOKENS: Record<string, number> = pro
        ? { "1K": 1120, "2K": 1120, "4K": 2000 }
        : { "1K": 1120, "2K": 1680, "4K": 3780 };
    const limit = body.model === "gemini-nano-banana-2.1" ? 131_072 : 65_536;
    const blocks = typeof body.input === "string"
        ? [{ type: "text", text: body.input }]
        : body.input;
    const media = body.previous_interaction_id !== undefined ||
        blocks.some((block) => block.type !== "text");
    const text = blocks.reduce(
        (sum, block) => sum + (block.text?.length ?? 0) * 3,
        0,
    );
    return {
        counts: {
            input_token: media ? limit : Math.min(text, limit),
            text_output_token: 0,
            image_output_token: TOKENS[body.response_format.image_size] ?? 3780,
            ...((body.tools?.length ?? 0) > 0 ? { search_query: 1 } : {}),
        },
    };
};

/** Settle on the interaction's own `usage`. An image without image tokens
 *  falls back to the size's published count (a vendor anomaly, said out
 *  loud) rather than giving the image away. */
export const evidenceImage = (
    { data, utils, logger }: {
        data: { input: { body: BoundBody }; output: Json };
        utils: FnUtils;
        logger: HookLogger;
    },
): FnUsage => {
    const sum = (path: string, key: string, want: string, count: string) => {
        const list = utils.json.optionalGet(data.output, path);
        let n = 0;
        for (const m of Array.isArray(list) ? list : []) {
            if (
                m !== null && typeof m === "object" && !Array.isArray(m) &&
                m[key] === want && typeof m[count] === "number"
            ) n += m[count];
        }
        return n;
    };
    const BY = "$.usage.output_tokens_by_modality";
    let image = sum(BY, "modality", "image", "tokens");
    if (image === 0) {
        const pro = data.input.body.model === "gemini-3-pro-image";
        const TOKENS: Record<string, number> = pro
            ? { "1K": 1120, "2K": 1120, "4K": 2000 }
            : { "1K": 1120, "2K": 1680, "4K": 3780 };
        image = TOKENS[data.input.body.response_format.image_size] ?? 3780;
        logger.warn(
            "gemini image returned without image usage - billing the estimate",
        );
    }
    const searches = sum(
        "$.usage.grounding_tool_count",
        "type",
        "google_search",
        "count",
    );
    return {
        counts: {
            input_token: utils.json.optionalNum(
                data.output,
                "$.usage.total_input_tokens",
            ) ?? 0,
            text_output_token: sum(BY, "modality", "text", "tokens") +
                (utils.json.optionalNum(
                    data.output,
                    "$.usage.total_thought_tokens",
                ) ?? 0),
            image_output_token: image,
            ...(searches > 0 ? { search_query: searches } : {}),
        },
    };
};

/** The synchronous create. An interaction that did not complete, or that
 *  answered without an image (a refusal in words), is a failed run and is
 *  not billed. */
export const startImage = async (
    { utils, logger }: { utils: LifecycleUtils; logger: HookLogger },
): Promise<LifecycleOutcome> => {
    const res = await utils.request();
    if (res.status < 200 || res.status >= 300) {
        return { kind: "COMPLETED", httpStatus: res.status, output: res.body };
    }
    const status = utils.json.optionalStr(res.body, "$.status");
    const steps = utils.json.optionalGet(res.body, "$.steps");
    const drawn = (Array.isArray(steps) ? steps : []).some((step) =>
        step !== null && typeof step === "object" && !Array.isArray(step) &&
        step.type === "model_output" && Array.isArray(step.content) &&
        step.content.some((c) =>
            c !== null && typeof c === "object" && !Array.isArray(c) &&
            c.type === "image"
        )
    );
    if (status === "completed" && drawn) {
        return { kind: "COMPLETED", httpStatus: 200, output: res.body };
    }
    logger.warn("gemini interaction returned no image", {
        status: status ?? null,
    });
    return {
        kind: "COMPLETED",
        httpStatus: 502,
        providerHttpStatus: res.status,
        output: res.body,
    };
};

export const imageNotes = [
    "The image is base64 in the result: steps[] entry of type model_output, " +
    "content block of type image (data, mime_type).",
    "An answer without an image, such as a refusal, fails the run unbilled.",
    "Every image carries Google's invisible SynthID watermark.",
];
