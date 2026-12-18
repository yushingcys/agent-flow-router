// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get video information V2",
        summary: "Get video information V2",
        description:
            '### Purpose:\n- Fetch YouTube video details via an alternative extraction path (more stable field extraction)\n- Use when v1 `/get_video_info` returns empty title/author (age-gated, unlisted, music videos, etc.)\n\n### Download and proxy:\n- **No proxy is required from you to call this detail endpoint**, and it does\n  not accept `proxy_url`. Media URLs in raw data, if any, are not guaranteed\n  to download from a different public exit.\n- For downloading, use get_video_streams_v3. Prefer a US residential proxy\n  with a fixed exit or sticky session, or a static residential/ISP proxy with\n  a fixed public exit; datacenter proxies are not the first choice. The US is\n  not mandatory: choose a region where the video is available and keep the\n  same actual exit for downloading.\n\n### Parameters:\n\n#### 📌 Required (one of):\n**video_id** (string) - Video ID, e.g. `"dQw4w9WgXcQ"`\n\n**video_url** (string) - Full video URL (ignored if video_id provided)\n\n#### ⚙️ Optional:\n**need_format** (bool) - Whether to return cleaned payload. Default `True`\n\n### Difference from get_video_info:\n- **get_video_info**: Richer field set (like_count_text / merchandise / endscreen /\n  super_title / subscriber_count_text / is_verified, etc.), but less stable extraction\n  in some scenarios\n- **get_video_info_v2 (this)**: More stable core fields, drops v1-only ancillary fields\n\n### Return fields (`need_format=True`):\nVideo identity, channel details, publish and duration values, availability and live status,\nengage...',
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_video_info_v2_api_v1_youtube_web_v2_get_video_info_v2_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_video_info_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
