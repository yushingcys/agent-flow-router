import { z } from "zod";
import { zMediaUrl } from "../../../schema/media.ts";

/** `fal-ai/mmaudio-v2` input (queue OpenAPI, 2026-12-25). `mask_away_clip` is
 *  left out: fal does not say what it does. */
export const zMmaudioBody = z.object({
    video_url: zMediaUrl("the video to add sound to"),
    prompt: z.string().describe(
        "The sound to make, such as: rain on a tin roof, distant thunder.",
    ),
    negative_prompt: z.string().describe("Sounds to avoid.").optional(),
    duration: z.number().min(1).max(30).describe(
        "Seconds of audio, 1 to 30. Sets the price.",
    ).optional(),
    cfg_strength: z.number().min(0).max(20).describe(
        "How closely to follow the prompt. fal defaults to 4.5.",
    ).optional(),
    num_steps: z.number().int().min(4).max(50).describe("fal defaults to 25.")
        .optional(),
    seed: z.number().int().min(0).max(65535).describe("Repeat a result.")
        .optional(),
}).strict();
