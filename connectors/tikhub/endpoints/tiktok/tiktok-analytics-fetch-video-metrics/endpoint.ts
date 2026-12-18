// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Analytics: Get video metrics",
        summary: "Get video metrics",
        description:
            '### Purpose:\n- Retrieve detailed analytics data for TikTok videos, including views, likes, comments, and favorites\n- Provide total statistics and daily trends for 14 days since the release date, facilitating video performance analysis\n- Help creators analyze content effectiveness, evaluate user engagement, and optimize content strategy\n\n### Parameters:\n- item_id: Video ID, required parameter, can be obtained from video sharing links or TikTok Studio\n\n### Return Description:\n- `item_id`: The requested video ID\n- `video_views`: Total number of video views\n  - `value`: View count value\n- `video_views_14_days`: Daily view trends for the past 14 days\n  - `interval`: Data interval type\n  - `value`: List of daily data\n- `likes`: Total number of likes on the video\n  - `value`: Like count value\n- `likes_14_days`: Daily like trends for the past 14 days\n- `comments`: Total number of comments on the video\n  - `value`: Comment count value\n- `comments_14_days`: Daily comment trends for the past 14 days\n- `favorites`: Total number of times the video was favorited\n  - `value`: Favorite count value\n- `favorites_14_days`: Daily favorite trends for the past 14 days\n- `video_summary`: Overview analysis of video performance\n  - `title`: Overview title\n  - `content`: Overview content\n  - `summary_type`: Overview type\n\n### Example Response:\n```json\n{\n  "code": 200,\n  "router": "/api/v1/tiktok/analytics/fetch_video_metrics",\n  "params": {\n    "item_id": "7502551047378832671"\n  },\n  "data": {\n    ...',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Analytics-API/fetch_video_metrics_api_v1_tiktok_analytics_fetch_video_metrics_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/analytics/fetch_video_metrics",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
