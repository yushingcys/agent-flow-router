import { z } from "zod";
import { zVideoInput } from "../../../schema/video.ts";

/**
 * xAI `POST /v1/videos/edits` body — faithful vendor mirror (D25).
 *
 * Video editing inherits the source clip's duration, aspect ratio, and
 * resolution (capped at 720p), so duration/aspect_ratio/resolution are not
 * accepted on this endpoint.
 */
export const zVideoEditsBody = z
    .object({
        prompt: z
            .string()
            .min(1)
            .describe(
                "Text instructions describing the edits to apply to the " +
                    "source video while keeping everything else unchanged.",
            ),
        video: zVideoInput.describe(
            "Source MP4 video to edit (max 8.7 seconds; public https:// URL " +
                "or base64 data: URI).",
        ),
    })
    .strict();
