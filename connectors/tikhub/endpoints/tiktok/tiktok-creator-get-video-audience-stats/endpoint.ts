// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Creator: Get Video Audience Analysis Data",
        summary: "Get Video Audience Analysis Data",
        description:
            '### Purpose:\n- Retrieve audience profile statistics for a specified TikTok video, including gender distribution, age distribution, and regional distribution.\n- Useful for accurately understanding the characteristics of the video audience to guide content creation, product selection, and marketing strategy optimization.\n- Supports trend analysis across different time intervals (daily/weekly/monthly).\n\n### Notes:\n- Requires item_id (video ID).\n- Audience profile data is based on characteristics of users who viewed and interacted with the video.\n\n### Return Description:\n- `segments`:\n  - `time_selector`: Time filtering parameters (period, granularity, start_timestamp, end_timestamp)\n  - `filter`: Query conditions (creator_id, item_id)\n  - `timed_profile`: Audience profile statistics\n    - `start_timestamp`: Start timestamp\n    - `end_timestamp`: End timestamp\n    - `stats`:\n      - `follower_genders`: Gender distribution\n        - `key`: Gender ("female" or "male")\n        - `value`: Proportion (string, range 0-1)\n      - `follower_ages`: Age group distribution\n        - `key`: Age group (e.g., "18-24", "25-34")\n        - `value`: Proportion (string, range 0-1)\n      - `follower_regions`: Regional distribution\n        - `key`: Country code (e.g., "US")\n        - `value`: Proportion (string, range 0-1)\n      - `profile_type`: Profile type, fixed value 2 (Audience Profile)\n\n### Example Request Body:\n```json\n{\n  "cookie": "your_cookie",\n  "start_date": "04-01-2025",\n  "item_id":...',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Creator-API/get_video_audience_stats_api_v1_tiktok_creator_get_video_audience_stats_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/creator/get_video_audience_stats",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
