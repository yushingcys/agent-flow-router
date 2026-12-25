import { z } from "zod";
import { promptItem, zResolution } from "../../../schema/video.ts";
import {
    FLAGSHIP_PROMPT,
    referenceVideoItem,
    zAdaptiveAspectRatio,
    zDynamicRange,
    zFlagshipDuration,
    zFlagshipImageUrl,
    zMediaHandle,
    zOmniAudio,
} from "../../../schema/flagship.ts";

/** `POST /omni-video/kling-4.0` body, the vendor mirror (D25). Docs
 *  https://kling.ai/document-api/api/video/4-0/video-omni. The count and
 *  combination rules are cross-field and live in the endpoint's notes. */
export const zOmniVideoKling40Body = z.object({
    contents: z.array(
        z.discriminatedUnion("type", [
            promptItem(26_000, FLAGSHIP_PROMPT(26_000, 11_000)),
            z.object({
                type: z.enum([
                    "first_frame",
                    "middle_frame",
                    "last_frame",
                    "refer_image",
                ]).describe(
                    "first_frame / middle_frame / last_frame pin keyframes; " +
                        "refer_image is a reference for subject, scene or " +
                        "style.",
                ),
                url: zFlagshipImageUrl,
                id: zMediaHandle.optional(),
            }).strict(),
            referenceVideoItem(30),
        ]),
    ).min(1).max(16).describe(
        "One prompt item, then up to 15 references: at most 10 images and " +
            "5 videos.",
    ),
    settings: z.object({
        audio: zOmniAudio.optional(),
        resolution: zResolution(["720p", "1080p", "4k"], "1080p").optional(),
        dynamic_range: zDynamicRange.optional(),
        aspect_ratio: zAdaptiveAspectRatio.optional(),
        duration: zFlagshipDuration(30).optional(),
    }).strict().optional(),
}).strict();
