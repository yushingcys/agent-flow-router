// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get video streams info",
        summary: "Get video streams info",
        description:
            "### ⚠️ Important Notice:\n- **This endpoint ONLY returns format information, URL fields are null**\n- For the two-step flow, use get_signed_stream_url to obtain a playback URL\n- For downloads using your own proxy and exit, **prefer get_video_streams_v3**\n\n### Proxy requirements:\n- **No proxy is required from you to call this endpoint.** It has no `proxy_url`\n  parameter and returns no downloadable media URL.\n- For a download with a controlled exit, prefer get_video_streams_v3 with a\n  **US residential proxy** offering a fixed exit or sticky session, or a static\n  residential/ISP proxy with a fixed public exit. A datacenter proxy is not the\n  first choice. The US is not mandatory: use a region where the video is available\n  and keep the same exit for URL retrieval and download.\n\n### Purpose:\n- Get all quality format information for YouTube video\n- Returns standard formats (merged audio/video) and adaptive formats (separate audio/video)\n\n### Parameters:\n- video_id: Video ID (recommended)\n- video_url: Full video URL (optional, ignored if video_id is provided)\n\n### Returns:\n- Basic video info (title, author, duration, view count, etc.)\n- formats: Standard format streams (audio and video combined)\n- adaptive_formats: Adaptive format streams (video-only or audio-only)\n  - Each format contains: itag, mime_type, quality label, resolution, bitrate, etc.\n  - ⚠️ **url field is null** (YouTube requires signature decryption to get actual playback URL)\n  - has_signature=true means need to...",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_video_streams_api_v1_youtube_web_v2_get_video_streams_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_video_streams",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
