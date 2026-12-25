// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Video Download",
        summary:
            "Get the playable media files behind a TikTok video URL: the clean no-watermark MP4 and the cover image, with duration and pixel dimensions, plus the watermarked MP4 TikTok's own save button produce...",
        description:
            "Get the playable media files behind a TikTok video URL: the clean no-watermark MP4 and the cover image, with duration and pixel dimensions, plus the watermarked MP4 TikTok's own save button produces when the serving source has it. A photo-mode post has no video: for one, videoUrl and sdVideoUrl carry the post's music (an audio file) and watermarkedUrl is usually absent, or the call may answer not found; use tiktok.photos for its images.",
        docsUrl: "https://getanyapi.com/api/tiktok/video-download",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.video_download",
    request: { method: "POST", path: "/v1/run/tiktok.video_download" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00012 },
            label: "request",
        },
    },
});
