// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch discussion search",
        summary: "Fetch discussion search",
        description:
            '### Purpose:\n- Fetch discussion/Q&A search results from Douyin App.\n- Supports filtering by keyword, sort type, publish time, content type, etc.\n\n### Notes:\n- This API focuses on discussion and Q&A content, not including other content types.\n- Set `cursor` to 0 and `search_id` to an empty string for the first request.\n- The response includes video details, author info, playback info, statistics, hashtags, etc.\n\n### Parameters:\n- keyword: Search keyword, e.g., "study abroad"\n- cursor: Pagination cursor (0 for first page, use the last response cursor for subsequent pages)\n- sort_type: Sorting method\n  - `0`: Comprehensive\n  - `1`: Most likes\n  - `2`: Latest\n- publish_time: Publish time filter\n  - `0`: Unlimited\n  - `1`: Last day\n  - `7`: Last week\n  - `180`: Last half year\n- filter_duration: Video duration filter\n  - `0`: Unlimited\n  - `0-1`: Within 1 minute\n  - `1-5`: 1 to 5 minutes\n  - `5-10000`: More than 5 minutes\n- content_type: Content type filter\n  - `0`: Unlimited\n  - `1`: Video\n  - `2`: Picture\n  - `3`: Article\n- search_id: Search ID used for pagination\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "study abroad",\n    "cursor": 0,\n    "sort_type": "0",\n    "publish_time": "0",\n    "filter_duration": "0",\n    "content_type": "0",\n    "search_id": ""\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- `data`: List of search result items\n  - `type`: Result type (usually `1`)\n  - `aweme_info`: Video information\n    - `aweme_id...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_discuss_search_api_v1_douyin_search_fetch_discuss_search_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_discuss_search",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
