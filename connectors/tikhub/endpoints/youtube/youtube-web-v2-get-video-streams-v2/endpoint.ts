// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get video streams info V2",
        summary: "Get video streams info V2",
        description:
            "### ✅ Features:\n- **Automatically returns decrypted playback URLs for all formats**\n- No need to call get_signed_stream_url endpoint separately\n- Get all quality URLs in one request\n\n### Proxy requirements:\n- **You do not need to configure or provide a proxy to call this endpoint.** It\n  does not accept `proxy_url` or let you choose the public exit for its URLs.\n- A returned URL is not guaranteed to download from any network; a downloader\n  using a different public exit may receive 403. **Prefer get_video_streams_v3**\n  when you need to control the proxy used for downloading.\n- For V3, prefer a **US residential proxy** with a fixed exit or sticky session,\n  or a static residential/ISP proxy with a fixed public exit. Datacenter proxies\n  are not the first choice. The US is not mandatory: choose a region where the\n  video is available and keep the same actual exit for retrieval and download.\n\n### Purpose:\n- Get all quality format information and playback URLs for YouTube video\n- Returns standard formats (merged audio/video) and adaptive formats (separate audio/video)\n- Suitable for scenarios that need to display all quality options\n\n### Parameters:\n- video_id: Video ID (recommended)\n- video_url: Full video URL (optional, ignored if video_id is provided)\n\n### Returns:\n- Basic video info (title, author, duration, view count, etc.)\n- formats: Standard format streams (audio and video combined)\n- adaptive_formats: Adaptive format streams (video-only or audio-only)\n  - Each format...",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_video_streams_v2_api_v1_youtube_web_v2_get_video_streams_v2_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_video_streams_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.004 },
        },
    },
});
