import { defineEndpoint } from "@shared/core";
import { evidenceFlagshipVideo, videoLine } from "../../schema/flagship.ts";
import { zDraftToVideoKling45PreviewBody } from "./schema/inputs.ts";

/** Kling 4.5 Preview draft-to-video: the 1080p final cut of a 480p draft. */
const zSettings = zDraftToVideoKling45PreviewBody.shape.settings.unwrap();

export default defineEndpoint({
    meta: {
        displayName: "Kling 4.5 Preview Draft to Video",
        summary:
            "Turn an approved 480p Kling 4.5 Preview draft into its 1080p final cut.",
        description: "Render the 1080p final cut of a 480p draft made with " +
            "Kling 4.5 Preview text-to-video or image-to-video. The draft " +
            "fixes everything: no new prompt or input, same length and " +
            "aspect ratio. Billed at 1.57 units per second of the draft's " +
            "length, on top of what the draft cost. Returns outputs[].url " +
            "(MP4, 30-day link) with the generated duration. Suited for: " +
            "paying the full rate only for takes you have already checked.",
        categories: ["video-generation"],
        docsUrl:
            "https://kling.ai/document-api/api/video/4-5-preview/draft-to-video",
        notes: [
            "A draft converts for 14 days after it succeeds " +
            "(outputs[].expires_at on the draft run). Each conversion is " +
            "billed again.",
            "The pre-run hold assumes a 45-second draft, the longest there " +
            "is, and settles on the draft's real length.",
        ],
    },
    request: { method: "POST", path: "/draft-to-video/kling-4.5-preview" },
    input: {
        schema: {
            body: zDraftToVideoKling45PreviewBody.extend({
                settings: zSettings.extend({
                    resolution: zSettings.shape.resolution.unwrap()
                        .default("1080p"),
                }).prefault({}),
            }),
        },
    },
    usage: {
        model: videoLine(1.57, "1080p seconds", "at 1080p"),
        /** The draft's length is not in the request: hold the 45 s cap. */
        estimate: () => ({ counts: { SECOND: 45 } }),
        evidence: evidenceFlagshipVideo,
    },
});
