import { z } from "zod";
import { zResolution } from "../../../schema/video.ts";
import {
    zDynamicRange,
    zFlagshipAspectRatio,
    zFlagshipDuration,
    zFlagshipPrompt,
} from "../../../schema/flagship.ts";

/** `POST /text-to-video/kling-4.0` body, the vendor mirror (D25). Docs
 *  https://kling.ai/document-api/api/video/4-0/text-to-video. */
export const zTextToVideoKling40Body = z.object({
    prompt: zFlagshipPrompt(26_000, 11_000),
    settings: z.object({
        resolution: zResolution(["720p", "1080p", "4k"], "1080p").optional(),
        dynamic_range: zDynamicRange.optional(),
        aspect_ratio: zFlagshipAspectRatio.optional(),
        duration: zFlagshipDuration(30).optional(),
    }).strict().optional(),
}).strict();
