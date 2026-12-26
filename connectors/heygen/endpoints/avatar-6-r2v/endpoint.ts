import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import {
    avatarBound,
    avatarFields,
    avatarModel,
    avatarNotes,
    estimateAvatar,
    evidenceAvatar,
} from "../../schema/avatar.ts";
import { zUrlMedia } from "../../schema/media.ts";
import { videoPoll, videoStart } from "../../schema/video.ts";

/** HeyGen Avatar 6 from a reference video: `POST /v3/models/avatars`, then poll. */
export default defineEndpoint({
    meta: {
        displayName: "HeyGen Reference Video to Talking Video",
        summary:
            "Make the character in a reference video perform a speech recording, HeyGen Avatar 6.",
        description:
            "Keep a character's own gestures and mannerisms: HeyGen Avatar 6 " +
            "studies one reference video and makes the character in it " +
            "perform your speech recording, at 1080p or 2k. Add a matching " +
            "photo for a closer likeness. Returns the job record with " +
            "`video_url`, `duration`, `width` and `height`.",
        docsUrl: "https://developers.heygen.com/docs/models/avatar-6",
        categories: ["video-generation"],
        notes: [
            ...avatarNotes,
            "A realistic video of a real person needs HeyGen's Enterprise " +
            "video-reference access and answers 422 " +
            "realistic_human_reference_not_allowed without it; animated " +
            "characters work. Use /v1/video/heygen-avatar-6-i2v for a photo " +
            "of a person.",
        ],
    },
    endpoint: "/v1/video/heygen-avatar-6-r2v",
    request: { method: "POST", path: "/v3/models/avatars" },
    input: {
        schema: {
            body: z.object({
                ...avatarFields,
                ...avatarBound,
                reference_videos: z.array(
                    zUrlMedia(
                        "reference video, 2 seconds or longer, up to 50 MB",
                    ),
                ).length(1).describe("Exactly one reference video."),
                reference_images: z.array(
                    zUrlMedia("matching photo, up to 32 MB"),
                ).max(1).describe("Optionally one photo of the same character.")
                    .optional(),
            }).strict(),
        },
    },
    usage: {
        model: avatarModel,
        estimate: estimateAvatar,
        evidence: evidenceAvatar,
    },
    lifecycle: { start: videoStart, poll: videoPoll },
});
