import { z } from "zod";
import { zVideoInput } from "../../../schema/video.ts";

/**
 * xAI `POST /v1/videos/extensions` body — faithful vendor mirror (D25):
 * optionality only, no defaults (duration default lives at the binding).
 */
export const zVideoExtensionsBody = z
    .object({
        prompt: z
            .string()
            .min(1)
            .describe(
                "Text description of what should happen next in the extended " +
                    "continuation of the video.",
            ),
        video: zVideoInput.describe(
            "Source MP4 video to extend (2-15 seconds; public https:// URL " +
                "or base64 data: URI).",
        ),
        duration: z
            .number()
            .int()
            .min(2)
            .max(10)
            .describe(
                "Length in whole seconds of the newly extended portion only " +
                    "(2-10 seconds).",
            )
            .optional(),
    })
    .strict();
