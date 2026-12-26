import { z } from "zod";
import { zMediaUrl } from "../../../schema/media.ts";

/** `fal-ai/flux-kontext/dev` input (queue OpenAPI, 2026-12-25). `sync_mode`
 *  (inline data URI) and `enable_safety_checker` (turning it off needs an
 *  account authorization) are left out. */
export const zFluxKontextDevBody = z.object({
    prompt: z.string().min(1).describe("The edit to apply."),
    image_url: zMediaUrl("the image to edit, up to 100 MB"),
    num_images: z.number().int().min(1).max(4).describe(
        "Images to generate, 1 to 4. Each one is billed.",
    ).optional(),
    resolution_mode: z.enum([
        "auto",
        "match_input",
        "1:1",
        "16:9",
        "21:9",
        "3:2",
        "2:3",
        "4:5",
        "5:4",
        "3:4",
        "4:3",
        "9:16",
        "9:21",
    ]).describe(
        "Output shape. match_input (fal's default) follows the source image.",
    ).optional(),
    guidance_scale: z.number().min(1).max(20).describe(
        "How closely to follow the prompt. fal defaults to 2.5.",
    ).optional(),
    num_inference_steps: z.number().int().min(10).max(50).describe(
        "fal defaults to 28.",
    ).optional(),
    acceleration: z.enum(["none", "regular", "high"]).describe(
        "Trade quality for speed. fal defaults to none.",
    ).optional(),
    seed: z.number().int().describe("Same seed and prompt, same image.")
        .optional(),
    output_format: z.enum(["jpeg", "png"]).describe("fal defaults to jpeg.")
        .optional(),
}).strict();
