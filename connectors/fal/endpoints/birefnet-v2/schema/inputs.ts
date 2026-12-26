import { z } from "zod";
import { zMediaUrl } from "../../../schema/media.ts";

/** `fal-ai/birefnet/v2` input (queue OpenAPI, 2026-12-25). `sync_mode`
 *  (inline data URI) is left out. */
export const zBirefnetBody = z.object({
    image_url: zMediaUrl("the image to cut out"),
    model: z.enum([
        "General Use (Light)",
        "General Use (Light 2K)",
        "General Use (Heavy)",
        "Matting",
        "Portrait",
        "General Use (Dynamic)",
    ]).describe(
        "Light (fal's default) is fastest, Light 2K is trained for 2K images, " +
            "Heavy is slower and more accurate, Matting keeps soft edges, " +
            "Portrait is for people, Dynamic works from 256x256 to 2304x2304.",
    ).optional(),
    operating_resolution: z.enum(["1024x1024", "2048x2048", "2304x2304"])
        .describe(
            "Higher is more accurate on large images. 2304x2304 needs the " +
                "Dynamic model. fal defaults to 1024x1024.",
        ).optional(),
    refine_foreground: z.boolean().describe(
        "Clean the edges with the estimated mask. fal defaults to true.",
    ).optional(),
    output_mask: z.boolean().describe("Also return the mask.").optional(),
    mask_only: z.boolean().describe("Return only the mask.").optional(),
    output_format: z.enum(["webp", "png", "gif"]).describe(
        "fal defaults to png.",
    ).optional(),
}).strict();
