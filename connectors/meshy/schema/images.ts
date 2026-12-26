import { z } from "zod";
import { type FnUsage, Unit, UsageModelKind } from "@shared/core";

/** What Text to Image and Image to Image share: the body fields and the
 *  per-model rate card. */
export const imageFields = {
    ai_model: z.enum([
        "nano-banana",
        "nano-banana-2",
        "nano-banana-2-lite",
        "nano-banana-2-1",
        "nano-banana-3",
        "nano-banana-pro",
        "gpt-image-2",
        "gpt-image-2-5-flare",
        "gpt-image-2-5-sunburst",
        "gpt-image-2-6-flare",
        "gpt-image-2-6-sunburst",
    ]).describe("Image model. It sets the price."),
    prompt: z.string().min(1).describe("What to make."),
    aspect_ratio: z.enum(["1:1", "16:9", "9:16", "4:3", "3:4", "3:2", "2:3"])
        .describe(
            "Image shape. Meshy defaults to 1:1. 3:2 and 2:3 need a GPT Image " +
                "model. Not with generate_multi_view.",
        ).optional(),
    background: z.enum(["transparent", "opaque"]).describe(
        "transparent (Meshy's default) removes the background and returns a " +
            "PNG.",
    ).optional(),
    generate_multi_view: z.boolean().describe(
        "Return front, side and back views as separate images, ready for " +
            "Multi-Image to 3D.",
    ).optional(),
};

const image = (amount: number) => ({
    kind: UsageModelKind.PER_UNIT,
    unit: Unit.RESULT,
    consumes: { credit: "default", amount },
});

/** Credits per request by image model. The GPT Image models cost more when
 *  they work from reference images. */
export const imageModel = <const G extends number>(gptImage: G) => ({
    kind: UsageModelKind.COMPOSITE,
    components: {
        "nano-banana": { ...image(3), label: "Nano Banana request" },
        "nano-banana-2": { ...image(6), label: "Nano Banana 2 request" },
        "nano-banana-2-lite": {
            ...image(3),
            label: "Nano Banana 2 Lite request",
        },
        "nano-banana-2-1": { ...image(4), label: "Nano Banana 2.1 request" },
        "nano-banana-3": { ...image(4), label: "Nano Banana 3 request" },
        "nano-banana-pro": { ...image(9), label: "Nano Banana Pro request" },
        "gpt-image": { ...image(gptImage), label: "GPT Image request" },
    },
} as const);

export const countImage = (
    { data }: { data: { input: { body: { ai_model: string } } } },
): FnUsage => {
    const model = data.input.body.ai_model;
    return {
        counts: { [model.startsWith("gpt-image") ? "gpt-image" : model]: 1 },
    };
};
