// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub YouTube Web V2: Get video captions async job result",
        summary: "Get video captions async job result",
        description:
            '### Purpose:\n- Get the result of an asynchronous caption job\n- For large videos, `/get_video_captions` returns `status="processing"` with a\n  `job_id`; use that `job_id` here to retrieve the final captions\n- Single-shot, non-blocking query; poll it until the job completes\n\n### Parameters:\n- job_id: Async job ID (returned by `/get_video_captions`)\n- format: Caption format (applies only when the job is completed)\n  - srt: SubRip subtitle format (with timestamps)\n  - xml: XML format\n  - json3: JSON format\n  - txt: Plain text (no timestamps)\n\n### Returns:\n#### Processing:\n```json\n{ "job_id": "123e4567-e89b-12d3-a456-426614174000", "status": "queued" }\n```\n- status is `queued` or `active`; retry later\n\n#### Completed:\n```json\n{\n  "job_id": "123e4567-e89b-12d3-a456-426614174000",\n  "status": "completed",\n  "language_code": "en",\n  "language_name": "English",\n  "format": "srt",\n  "content": "<caption content>",\n  "available_languages": ["en", "ja"]\n}\n```\n\n### Notes:\n- Returns an error if the job failed\n- Recommended polling interval: 2-5 seconds (this endpoint is rate-limited,\n  please do not poll aggressively)\n- A job_id may only be queried by the account that created it; others get 403',
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_video_captions_result_api_v1_youtube_web_v2_get_video_captions_result_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_video_captions_result",
    },
    input: { schema: { queryParams: zQuery } },
    usage: { model: { kind: UsageModelKind.FREE } },
});
