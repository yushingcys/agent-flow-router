import { z } from "zod";
import { promptItem, zResolution } from "../../../schema/video.ts";
import {
    FLAGSHIP_PROMPT,
    zAdaptiveAspectRatio,
    zFlagshipDuration,
    zFlagshipImageUrl,
    zMediaHandle,
} from "../../../schema/flagship.ts";

/** `POST /image-to-video/kling-4.5-preview` body, the vendor mirror (D25).
 *  Docs https://kling.ai/document-api/api/video/4-5-preview/image-to-video.
 *  `prompt_mode` is absent: its non-default value is allowlisted. */
export const zImageToVideoKling45PreviewBody = z.object({
    contents: z.array(
        z.discriminatedUnion("type", [
            promptItem(52_000, FLAGSHIP_PROMPT(52_000, 22_000)),
            z.object({
                type: z.enum(["first_frame", "last_frame", "refer_image"])
                    .describe(
                        "first_frame / last_frame pin the opening and " +
                            "closing images; refer_image is a reference. The " +
                            "two kinds cannot be mixed in one request.",
                    ),
                url: zFlagshipImageUrl,
                id: zMediaHandle.optional(),
            }).strict(),
        ]),
    ).min(1).max(10).describe(
        "One prompt item, then either a first_frame with an optional " +
            "last_frame, or 1-9 refer_image items.",
    ),
    settings: z.object({
        resolution: zResolution(["480p", "1080p"], "1080p").optional(),
        aspect_ratio: zAdaptiveAspectRatio.optional(),
        duration: zFlagshipDuration(45).optional(),
    }).strict().optional(),
}).strict();
