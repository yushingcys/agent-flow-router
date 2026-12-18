// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Creator: Get Product Related Videos",
        summary: "Get Product Related Videos",
        description:
            '### Purpose:\n- Retrieve the list of all videos associated with a specified product along with their interaction metrics (such as like count, comment count, share count).\n- Useful for analyzing the promotional effectiveness and differences of the same product across different creators\' videos.\n- Supports time-based filtering, defaulting to the calendar month of the specified start_date.\n\n### Notes:\n- Requires both item_id (current video ID) and product_id (product ID).\n- Returns a list of other videos where the same product is featured.\n\n### Return Description:\n- `segments`:\n  - `time_selector`: Time filtering parameters (period, granularity, start_timestamp, end_timestamp)\n  - `filter`: Query conditions (creator_id, product_id, item_id)\n  - `timed_lists`: List of related videos\n    - `start_timestamp`: Start timestamp\n    - `end_timestamp`: End timestamp\n    - `stats`:\n      - `video_product_id`: Product ID\n      - `video`:\n        - `item_id`: Video ID\n        - `video_id`: Video internal ID\n        - `name`: Video caption/title\n        - `publish_time`: Publish timestamp\n        - `duration`: Video duration (seconds)\n        - `video_play_info`:\n          - `post_url`: Video cover image link\n          - `video_infos.main_url`: Main video URL\n      - `video_like_cnt`: Like count\n      - `video_comment_cnt`: Comment count\n      - `video_share_cnt`: Share count\n\n### Example Request Body:\n```json\n{\n  "cookie": "your_cookie",\n  "start_date": "04-01-2025",\n  "item_id": "749649...',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Creator-API/get_product_related_videos_api_v1_tiktok_creator_get_product_related_videos_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/creator/get_product_related_videos",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
