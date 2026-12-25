import { z } from "zod";
import { zResolution } from "../../../schema/video.ts";
import {
    zFlagshipAspectRatio,
    zFlagshipDuration,
    zFlagshipPrompt,
} from "../../../schema/flagship.ts";

/** `POST /text-to-video/kling-4.0-flash` body, the vendor mirror (D25). Docs
 *  https://kling.ai/document-api/api/video/4-0-flash/text-to-video. */
export const zTextToVideoKling40FlashBody = z.object({
    prompt: zFlagshipPrompt(26_000, 11_000),
    settings: z.object({
        resolution: zResolution(["720p"]).optional(),
        aspect_ratio: zFlagshipAspectRatio.optional(),
        duration: zFlagshipDuration(20).optional(),
    }).strict().optional(),
}).strict();
