import { z } from "zod";
import { promptItem, zResolution } from "../../../schema/video.ts";
import {
    FLAGSHIP_PROMPT,
    referenceVideoItem,
    zAdaptiveAspectRatio,
    zFlagshipDuration,
    zFlagshipImageUrl,
    zMediaHandle,
    zOmniAudio,
} from "../../../schema/flagship.ts";

/** `POST /omni-video/kling-4.0-flash` body, the vendor mirror (D25). Docs
 *  https://kling.ai/document-api/api/video/4-0-flash/video-omni. The count
 *  and combination rules are cross-field and live in the notes. */
export const zOmniVideoKling40FlashBody = z.object({
    contents: z.array(
        z.discriminatedUnion("type", [
            promptItem(26_000, FLAGSHIP_PROMPT(26_000, 11_000)),
            z.object({
                type: z.enum(["first_frame", "refer_image"]).describe(
                    "first_frame pins the opening image; refer_image is a " +
                        "reference for subject, scene or style.",
                ),
                url: zFlagshipImageUrl,
                id: zMediaHandle.optional(),
            }).strict(),
            referenceVideoItem(20),
        ]),
    ).min(1).max(16).describe(
        "One prompt item, then up to 15 references: at most 10 images and " +
            "5 videos.",
    ),
    settings: z.object({
        audio: zOmniAudio.optional(),
        resolution: zResolution(["720p"]).optional(),
        aspect_ratio: zAdaptiveAspectRatio.optional(),
        duration: zFlagshipDuration(20).optional(),
    }).strict().optional(),
}).strict();
