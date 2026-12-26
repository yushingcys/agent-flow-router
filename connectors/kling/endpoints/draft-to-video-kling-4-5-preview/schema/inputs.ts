import { z } from "zod";
import { zResolution } from "../../../schema/video.ts";

/** `POST /draft-to-video/kling-4.5-preview` body, the vendor mirror (D25).
 *  Docs https://kling.ai/document-api/api/video/4-5-preview/draft-to-video. */
export const zDraftToVideoKling45PreviewBody = z.object({
    draft_id: z.string().min(1).describe(
        "The outputs[].id of a succeeded 480p run of " +
            "/text-to-video/kling-4.5-preview or " +
            "/image-to-video/kling-4.5-preview, before its " +
            "outputs[].expires_at (14 days).",
    ),
    settings: z.object({
        resolution: zResolution(["1080p"], "1080p").optional(),
    }).strict().optional(),
}).strict();
