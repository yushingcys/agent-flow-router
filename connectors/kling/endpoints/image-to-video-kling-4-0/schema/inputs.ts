import { z } from "zod";
import { promptItem, zResolution } from "../../../schema/video.ts";
import {
    FLAGSHIP_PROMPT,
    zDynamicRange,
    zFlagshipDuration,
    zFlagshipImageUrl,
    zMediaHandle,
} from "../../../schema/flagship.ts";

/** `POST /image-to-video/kling-4.0` body, the vendor mirror (D25). Docs
 *  https://kling.ai/document-api/api/video/4-0/image-to-video. */
export const zImageToVideoKling40Body = z.object({
    contents: z.array(
        z.discriminatedUnion("type", [
            promptItem(26_000, FLAGSHIP_PROMPT(26_000, 11_000)),
            z.object({
                type: z.enum(["first_frame", "middle_frame", "last_frame"])
                    .describe(
                        "Which keyframe this image pins. List them in the " +
                            "order they should appear.",
                    ),
                url: zFlagshipImageUrl,
                id: zMediaHandle.optional(),
            }).strict(),
        ]),
    ).min(1).max(11).describe(
        "One prompt item and up to 10 keyframe images: first_frame, any " +
            "middle_frame, last_frame.",
    ),
    settings: z.object({
        resolution: zResolution(["720p", "1080p", "4k"], "1080p").optional(),
        dynamic_range: zDynamicRange.optional(),
        duration: zFlagshipDuration(30).optional(),
    }).strict().optional(),
}).strict();
