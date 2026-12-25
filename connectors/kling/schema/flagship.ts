import { z } from "zod";
import {
    type EnvelopeData,
    type EstimateData,
    type FnUsage,
    type FnUtils,
    type HookLogger,
    type Json,
    Unit,
    UsageModelKind,
} from "@shared/core";
import { zMediaUrl } from "./video.ts";

/**
 * Shared fragments of the FLAGSHIP generation (Kling 4.5 Preview, 4.0,
 * 4.0 Flash and Kling Image 4.0): the vendor-mirror pieces its models have
 * in common, its rate-line builders, and the quantity fns. Docs
 * https://kling.ai/document-api/llms.txt and price lists
 * https://kling.ai/document-api/pricing/base/video and .../base/image, all
 * read 2026-12-25. As on the older models, `options` (callback, external
 * id, watermark) and the account-level `element` and `voice` items are
 * deliberately absent.
 */

/** Kling counts English and other characters against separate budgets. A
 *  schema enforces the larger (English) one; the mix rule is Kling's. */
export const FLAGSHIP_PROMPT = (english: number, other: number) =>
    "Text prompt - scene, action in order, camera, style and sound; " +
    "positive and negative descriptions. Max " +
    `${english} English characters or ${other} non-English ones; a mix ` +
    "must fit both budgets proportionally.";

export const zFlagshipPrompt = (english: number, other: number) =>
    z.string().min(1).max(english).describe(FLAGSHIP_PROMPT(english, other));

export const zFlagshipAspectRatio = z
    .enum(["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"])
    .describe(
        "Aspect ratio (width:height) of the output. Kling defaults to 16:9.",
    );

export const zAdaptiveAspectRatio = z
    .enum(["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"])
    .describe(
        "Aspect ratio (width:height) of the output. adaptive (Kling's " +
            "default) follows a ratio named in the prompt, else the input " +
            "media where the model reads it, else 16:9.",
    );

export const zDynamicRange = z
    .enum(["sdr", "hdr"])
    .describe(
        "sdr, or hdr for HDR output at 1080p and 4k only, which adds a fee " +
            "per second. Kling defaults to sdr.",
    );

/** Free-form whole seconds, 3 to the model's cap. */
export function zFlagshipDuration(max: number) {
    return z.number().int().min(3).max(max).describe(
        `Length of the output in whole seconds (3-${max}). Billed per ` +
            "second. Wins over any length written in the prompt.",
    );
}

/** A reference handle; `@<id>` in the prompt points at the item. */
export const zMediaHandle = z.string().min(1).describe(
    "Handle to name this item in the prompt as @<id> (e.g. image_1). " +
        "Unique within the request.",
);

export const zFlagshipImageUrl = zMediaUrl.describe(
    "Public https:// URL of a JPG/JPEG/PNG: each side at least 300 px, " +
        "aspect ratio between 2:5 and 5:2, at most 30 MB.",
);

/** `settings.audio` of the Omni models, which always produce sound. */
export const zOmniAudio = z
    .enum(["native", "original"])
    .describe(
        "native (Kling's default): generate audio to match the video. " +
            "original: keep the sound of the base_video, else of the first " +
            "feature_video.",
    );

/** The Omni video items; `maxSeconds` bounds one clip and their total. */
export const referenceVideoItem = (maxSeconds: number) =>
    z.object({
        type: z.enum(["feature_video", "base_video"]).describe(
            "feature_video is a reference for motion or style; base_video " +
                "is the clip to EDIT. Either selects the with-video rate.",
        ),
        url: zMediaUrl.describe(
            `Public https:// URL of an MP4/MOV: 3-${maxSeconds} s, each ` +
                "side 700-4553 px (at most 8,294,400 px in area), aspect " +
                "ratio between 2:5 and 5:2, 24-60 fps, at most 300 MB.",
        ),
        id: zMediaHandle.optional(),
    }).strict();

/** One published per-second line of the Flagship video price list. */
export const videoLine = (amount: number, label: string, what: string) => ({
    kind: UsageModelKind.PER_UNIT,
    unit: Unit.SECOND,
    label,
    description: `${amount} units per second ${what}`,
    consumes: { credit: "flagship_video", amount },
} as const);

/** One published per-image line of the Flagship image price list. */
export const imageLine = (amount: number, label: string, what: string) => ({
    kind: UsageModelKind.PER_UNIT,
    unit: Unit.RESULT,
    label,
    description: `${amount} units per image ${what}`,
    consumes: { credit: "flagship_image", amount },
} as const);

interface VideoBody {
    contents?: { type: string }[];
    settings: { resolution: string; dynamic_range?: string };
}

type EstimateCtx<Body> = {
    data: Omit<EstimateData, "input"> & { input: { body: Body } };
};

type EvidenceCtx<Body> = {
    data: Pick<EnvelopeData, "usage"> & {
        input: { body: Body };
        output: Json;
    };
    utils: FnUtils;
    logger: HookLogger;
};

/** No video input: the requested seconds on the resolution's line (a model
 *  with one resolution has one line, keyed by its unit), plus the same
 *  seconds on its HDR surcharge. 720p has no HDR line (Kling rejects the
 *  pair for free), so it is never keyed on one. */
export const estimateFlagshipVideo = (
    { data }: EstimateCtx<{
        settings: {
            resolution: string;
            duration: number;
            dynamic_range?: string;
        };
    }>,
): FnUsage => {
    const s = data.input.body.settings;
    const { model } = data.usage;
    return {
        counts: {
            [model.kind === "PER_UNIT" ? model.unit : s.resolution]: s.duration,
            ...(s.dynamic_range === "hdr" && s.resolution !== "720p"
                ? { [s.resolution + "_hdr"]: s.duration }
                : {}),
        },
    };
};

/**
 * Settle on Kling's own billing seconds, `usage.output_duration` (the
 * requested length, not the file's), falling back to the generated
 * `outputs[].duration` when `usage` is absent. A video input moves the run
 * to the with-video line and bills input + output seconds, the input
 * counting at least as long as the output: Kling's two published rules
 * (output x 2, or input + output) in one expression.
 */
export const evidenceFlagshipVideo = (
    { data, utils, logger }: EvidenceCtx<VideoBody>,
): FnUsage => {
    const { settings, contents } = data.input.body;
    let seconds = Number(
        utils.json.optionalGet(data.output, "$.usage.output_duration"),
    );
    if (!(seconds > 0)) {
        const outputs = utils.json.optionalGet(data.output, "$.outputs");
        seconds = Math.round(
            (Array.isArray(outputs) ? outputs : []).reduce((sum: number, o) => {
                const n = o !== null && typeof o === "object" &&
                        !Array.isArray(o) && o.type === "video"
                    ? Number(o.duration)
                    : 0;
                return n > 0 ? sum + n : sum;
            }, 0),
        );
    }
    if (seconds === 0) {
        logger.warn(
            "kling task settled without a video duration - zero-billing",
        );
        return { counts: {} };
    }
    const hdr = settings.dynamic_range === "hdr" &&
            settings.resolution !== "720p"
        ? { [settings.resolution + "_hdr"]: seconds }
        : {};
    const withVideo = (contents ?? []).some((item) =>
        item.type === "feature_video" || item.type === "base_video"
    );
    if (!withVideo) {
        const { model } = data.usage;
        const line = model.kind === "PER_UNIT"
            ? model.unit
            : settings.resolution;
        return { counts: { [line]: seconds, ...hdr } };
    }
    const input = Number(
        utils.json.optionalGet(data.output, "$.usage.input_duration"),
    );
    return {
        counts: {
            [settings.resolution + "_with_video"]: seconds +
                (input > seconds ? input : seconds),
            ...hdr,
        },
    };
};

/**
 * Settle Kling Image on the images that came back, on the line the request
 * selects, plus the reference images it sent (every non-prompt item).
 */
export const evidenceFlagshipImage = (
    { data, utils }: EvidenceCtx<{
        contents: { type: string }[];
        settings: { resolution: string; skill?: string; length?: string };
    }>,
): FnUsage => {
    const { settings: s, contents } = data.input.body;
    const outputs = utils.json.optionalGet(data.output, "$.outputs");
    const page = s.skill === undefined
        ? ""
        : s.skill === "webpage"
        ? "webpage_"
        : "ecommerce_" + (s.length ?? "medium") + "_";
    return {
        counts: {
            [page + s.resolution]: (Array.isArray(outputs) ? outputs : [])
                .filter((o) =>
                    o !== null && typeof o === "object" && !Array.isArray(o) &&
                    o.type === "image"
                ).length,
            reference_image: contents.filter((item) => item.type !== "prompt")
                .length,
        },
    };
};
