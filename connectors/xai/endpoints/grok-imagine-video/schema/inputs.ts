import { z } from "zod";
import { zAspectRatio, zImageInput } from "../../../schema/video.ts";

/**
 * xAI `POST /v1/videos/generations` body for `grok-imagine-video` —
 * faithful vendor mirror (D25): optionality only, no defaults.
 */
export const zGrokImagineVideoBody = z
    .object({
        prompt: z
            .string()
            .min(1)
            .describe(
                "Text prompt describing the scene, motion, dialogue, or " +
                    "sound effects.",
            ),
        duration: z
            .number()
            .int()
            .min(1)
            .max(15)
            .describe("Video duration in whole seconds (1-15).")
            .optional(),
        aspect_ratio: zAspectRatio.optional(),
        resolution: z
            .enum(["480p", "720p"])
            .describe(
                "Output resolution. Rates per second: $0.05 (480p), $0.07 " +
                    "(720p).",
            )
            .optional(),
        image: zImageInput
            .describe(
                "Optional starting frame image for image-to-video generation " +
                    "($0.002 per input image).",
            )
            .optional(),
        reference_images: z
            .array(zImageInput)
            .min(1)
            .max(7)
            .describe(
                "Up to 7 reference images for character, object, or style " +
                    "consistency ($0.002 per image).",
            )
            .optional(),
    })
    .strict();
