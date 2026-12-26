import { z } from "zod";
import { type Json, Unit, UsageModelKind } from "@shared/core";

/**
 * What the FLUX pro endpoints share, read from each model's queue OpenAPI on
 * 2026-12-25. `sync_mode` is left out: it returns the image inline as a data
 * URI instead of a link.
 */
export const zAspectRatio = z.enum([
    "21:9",
    "16:9",
    "4:3",
    "3:2",
    "1:1",
    "2:3",
    "3:4",
    "9:16",
    "9:21",
]);

export const fluxFields = {
    prompt: z.string().min(1).describe(
        "What to make, or the edit to apply, in plain language.",
    ),
    num_images: z.number().int().min(1).max(4).describe(
        "Images to generate, 1 to 4. Each one is billed.",
    ).optional(),
    seed: z.number().int().describe(
        "Same seed and prompt, same image.",
    ).optional(),
    output_format: z.enum(["jpeg", "png"]).describe(
        "fal defaults to jpeg.",
    ).optional(),
    safety_tolerance: z.enum(["1", "2", "3", "4", "5", "6"]).describe(
        "1 is the strictest filter, 6 the most permissive. fal defaults to 2.",
    ).optional(),
    enhance_prompt: z.boolean().describe(
        "Let fal rewrite the prompt for better results.",
    ).optional(),
};

/** The Kontext endpoints add a guidance scale. */
export const kontextFields = {
    ...fluxFields,
    guidance_scale: z.number().min(1).max(20).describe(
        "How closely to follow the prompt. fal defaults to 3.5.",
    ).optional(),
};

/** Flat dollars per image. */
export const perImage = (amount: number) => ({
    kind: UsageModelKind.PER_UNIT,
    unit: Unit.RESULT,
    label: "images",
    consumes: { credit: "default", amount },
} as const);

export const estimateImages = (
    { data }: { data: { input: { body: { num_images: number } } } },
) => ({ counts: { RESULT: data.input.body.num_images } });

/** Images actually returned. */
export const countImages = (
    { data, utils }: {
        data: { output: Json };
        utils: {
            json: { optionalLen(v: Json, path: string): number | undefined };
        };
    },
) => ({
    counts: { RESULT: utils.json.optionalLen(data.output, "$.images") ?? 0 },
});
