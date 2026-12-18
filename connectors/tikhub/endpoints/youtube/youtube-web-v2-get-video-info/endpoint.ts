// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get video information",
        summary: "Get video information",
        description:
            '### Purpose:\n- Get YouTube video details\n- Returns raw complete data (includes playerResponse and initialData)\n\n### Download and proxy:\n- **No proxy is required from you to call this detail endpoint.** It does not\n  accept `proxy_url`. A media URL in `streamingData`, if present, is not\n  guaranteed to download from a different public exit.\n- For downloads, prefer get_video_streams_v3 with a US residential proxy\n  offering a fixed exit or sticky session, or a static residential/ISP proxy\n  with a fixed public exit. Datacenter proxies are not the first choice.\n  The US is not mandatory: use a region where the video is available and\n  keep the same exit for downloading.\n\n### Parameters:\n\n#### 📌 Required:\n**video_id** (string)\n- **Purpose**: Video ID\n- **How to get**: Extract from video URL, e.g., `https://www.youtube.com/watch?v=oaSNBz4qMQY`, video_id is `oaSNBz4qMQY`\n- **Example**: `"oaSNBz4qMQY"`\n\n#### ⚙️ Optional:\n**language_code** (string, optional)\n- **Purpose**: Set language preference\n- **Default**: `"zh-CN"`\n- **Values**: `"zh-CN"`, `"en-US"`, `"ja-JP"`, `"ko-KR"`, etc.\n\n### Response Structure:\n```json\n{\n  "playerResponse": {\n    "videoDetails": {},\n    "streamingData": {\n      "formats": [],\n      "adaptiveFormats": []\n    },\n    "microformat": {},\n    ...\n  },\n  "initialData": {\n    "contents": {\n      "twoColumnWatchNextResults": {\n        "results": {\n          "results": {\n            "contents": [\n              {\n                "videoPrimaryInfoRenderer": {......',
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_video_info_api_v1_youtube_web_v2_get_video_info_get",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/api/v1/youtube/web_v2/get_video_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
