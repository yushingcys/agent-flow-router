// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Creator: Get Video Detailed Statistics",
        summary: "Get Video Detailed Statistics",
        description:
            '### Purpose:\n- Retrieve detailed segmented statistics for a specified TikTok video within a given calendar month.\n- Supports analyzing new followers, likes, comments, shares, product views, and video completion rates across different time segments (daily/weekly/monthly).\n- Useful for deeply analyzing the performance changes of a single video over time, optimizing content strategies and promotional outcomes.\n\n### Notes:\n- Requires item_id (video ID).\n- Time range is based on the calendar month of start_date.\n- Large datasets will be automatically segmented based on granularity (daily/weekly/monthly).\n\n### Return Description:\n- `segments`:\n  - `time_selector`: Time filtering parameters (period, granularity, start_timestamp, end_timestamp)\n  - `filter`: Query conditions (creator_id, item_id)\n  - `timed_stats`: Segmented statistics list\n    - `start_timestamp`: Start timestamp\n    - `end_timestamp`: End timestamp\n    - `stats`:\n      - `creator_id`: Creator ID\n      - `item_id`: Video ID\n      - `new_follower_cnt`: Number of new followers\n      - `share_cnt`: Number of shares\n      - `comment_cnt`: Number of comments\n      - `like_cnt`: Number of likes\n      - `product_view_cnt`: Number of product views\n      - `video_completion_rate`: Video completion rate (string, range 0-1)\n\n### Example Request Body:\n```json\n{\n  "cookie": "your_cookie",\n  "start_date": "04-01-2025",\n  "item_id": "7496499484705246507"\n}\n```',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Creator-API/get_video_detailed_stats_api_v1_tiktok_creator_get_video_detailed_stats_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/creator/get_video_detailed_stats",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
