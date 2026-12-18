// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get video captions",
        summary: "Get video captions",
        description:
            '### Purpose:\n- Get video caption list or caption content for a specific language\n- Supports multiple caption format outputs\n\n### Parameters:\n- video_id: Video ID (recommended)\n- video_url: Full video URL (optional)\n- language_code: Language code (e.g. en, zh-Hans, a.en), returns available caption list if empty\n- format: Caption format\n  - srt: SubRip subtitle format (with timestamps)\n  - xml: Raw XML format\n  - json3: JSON format (YouTube raw structure)\n  - txt: Plain text (no timestamps)\n\n### Returns:\n#### Without language_code (caption language list):\n```json\n{\n  "video_id": "dQw4w9WgXcQ",\n  "captions": [\n    { "language_code": "en", "language_name": "English" },\n    { "language_code": "ja", "language_name": "Japanese" }\n  ]\n}\n```\n\n#### With language_code (caption content):\n- format=srt: Standard SRT subtitle content (with sequence numbers, timestamps, text)\n- format=txt: Plain text (text only, no timestamps)\n- format=xml: YouTube raw XML captions\n- format=json3: YouTube JSON format captions\n\n#### Large videos (async job):\n```json\n{\n  "video_id": "dQw4w9WgXcQ",\n  "status": "processing",\n  "job_id": "123e4567-e89b-12d3-a456-426614174000"\n}\n```\n- When `status="processing"` is returned, poll `/get_video_captions_result`\n  with the `job_id` to retrieve the final captions\n\n#### Video has no captions:\n```json\n{\n  "video_id": "dQw4w9WgXcQ",\n  "captions": [],\n  "message": "No transcript is available for this video",\n  "message_zh": "该视频没有可用字幕"\n}\n```\n\n### Usage flow:\n1. Call with...',
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_video_captions_api_v1_youtube_web_v2_get_video_captions_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_video_captions",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
