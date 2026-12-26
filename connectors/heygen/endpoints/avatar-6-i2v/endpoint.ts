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

/** HeyGen Avatar 6 from a photo: `POST /v3/models/avatars`, then poll. */
export default defineEndpoint({
    meta: {
        displayName: "HeyGen Photo to Talking Video",
        summary:
            "Turn one photo and a speech recording into a talking video, HeyGen Avatar 6.",
        description:
            "Animate a single photo so the person or character in it performs your " +
            "speech recording: lip-sync, expression and gestures from " +
            "HeyGen Avatar 6, at 1080p or 2k in the photo's proportions. " +
            "No avatar or voice setup. Steer the performance with " +
            "motion_prompt. Returns the job record with `video_url`, " +
            "`duration`, `width` and `height`.",
        docsUrl: "https://developers.heygen.com/docs/models/avatar-6",
        categories: ["video-generation"],
        notes: avatarNotes,
    },
    endpoint: "/v1/video/heygen-avatar-6-i2v",
    request: { method: "POST", path: "/v3/models/avatars" },
    input: {
        schema: {
            body: z.object({
                ...avatarFields,
                ...avatarBound,
                reference_images: z.array(
                    zUrlMedia("photo to animate, up to 32 MB"),
                ).length(1).describe("Exactly one photo."),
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
