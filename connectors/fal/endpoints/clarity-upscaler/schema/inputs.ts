import { z } from "zod";
import { zMediaUrl } from "../../../schema/media.ts";

/** `fal-ai/clarity-upscaler` input (queue OpenAPI, 2026-12-25). `sync_mode`
 *  (inline data URI) and `enable_safety_checker` are left out. */
export const zClarityUpscalerBody = z.object({
    image_url: zMediaUrl("the image to upscale"),
    upscale_factor: z.number().min(1).max(4).describe(
        "How much to enlarge each side. The output size sets the price.",
    ).optional(),
    prompt: z.string().describe(
        "What the image shows, to guide the added detail.",
    ).optional(),
    negative_prompt: z.string().describe("What to avoid.").optional(),
    creativity: z.number().min(0).max(1).describe(
        "How freely to invent detail. fal defaults to 0.35.",
    ).optional(),
    resemblance: z.number().min(0).max(1).describe(
        "How closely to keep the original. fal defaults to 0.6.",
    ).optional(),
    guidance_scale: z.number().min(0).max(20).describe(
        "How closely to follow the prompt. fal defaults to 4.",
    ).optional(),
    num_inference_steps: z.number().int().min(4).max(50).describe(
        "fal defaults to 18.",
    ).optional(),
    seed: z.number().int().min(0).describe("Repeat a result.").optional(),
}).strict();
