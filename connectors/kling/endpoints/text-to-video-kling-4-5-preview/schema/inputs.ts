import { z } from "zod";
import { zResolution } from "../../../schema/video.ts";
import {
    zAdaptiveAspectRatio,
    zFlagshipDuration,
    zFlagshipPrompt,
} from "../../../schema/flagship.ts";

/** `POST /text-to-video/kling-4.5-preview` body, the vendor mirror (D25).
 *  Docs https://kling.ai/document-api/api/video/4-5-preview/text-to-video.
 *  `prompt_mode` is absent: its non-default value is allowlisted. */
export const zTextToVideoKling45PreviewBody = z.object({
    prompt: zFlagshipPrompt(52_000, 22_000),
    settings: z.object({
        resolution: zResolution(["480p", "1080p"], "1080p").optional(),
        aspect_ratio: zAdaptiveAspectRatio.optional(),
        duration: zFlagshipDuration(45).optional(),
    }).strict().optional(),
}).strict();
