import { z } from "zod";
import { zMediaUrl } from "../../../schema/media.ts";

/** `fal-ai/aura-sr` input (queue OpenAPI, 2026-12-25). `upscale_factor` has
 *  one legal value, 4, so it is left out. */
export const zAuraSrBody = z.object({
    image_url: zMediaUrl("the image to upscale"),
    checkpoint: z.enum(["v1", "v2"]).describe(
        "Model version. fal defaults to v1.",
    ).optional(),
    overlapping_tiles: z.boolean().describe(
        "Remove visible seams, at twice the run time (and price).",
    ).optional(),
}).strict();
