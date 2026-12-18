// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch video search V3",
        summary: "Fetch video search V3",
        description:
            '### Purpose:\n- Search videos by keyword (V3), with 3-dimensional filters: publish date, video type, duration.\n- Besides basic video info, results carry operational metrics such as play count, like count and\n  author follower count — useful for content research and competitor analysis.\n\n### Notes:\n- Pagination is not supported; it returns one batch of results for the current filters.\n- All three filters are optional; leaving them at their defaults means no filtering.\n\n### Parameters:\n- query: Search keyword (required), e.g., "food"\n- date_type: Publish date filter, default 0=any\n    - Valid values: 0=any, 3=last 3 days, 7=last 7 days, 30=last 30 days\n- label_type: Video type (quality tag), default 0=any\n    - Valid values: 0=any, 1=low-follower hit, 2=high completion rate,\n      3=high follower growth, 4=high like rate\n- duration_type: Duration filter, default 0=any\n    - Valid values: 0=any, 1=0-15s, 6=15-60s, 7=60-120s, 8=120-180s, 9=over 180s\n\n### Request Body Example:\n```json\npayload = {\n    "query": "food",\n    "date_type": 7,\n    "label_type": 2,\n    "duration_type": 6\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- Video list. Each item contains:\n  - `itemId`: Video ID\n  - `itemTitle`: Video title\n  - Cover, duration, publish time\n  - Play count, like count, comment count, share count\n  - `authorId`: Author ID\n  - Author nickname and follower count',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_video_search_v3_api_v1_douyin_search_fetch_video_search_v3_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_video_search_v3",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
