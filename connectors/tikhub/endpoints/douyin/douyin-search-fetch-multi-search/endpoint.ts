// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch multi-type search",
        summary: "Fetch multi-type search",
        description:
            '### Purpose:\n- Fetch multiple types of search results (videos, users, music, hashtags, etc.) from Douyin App.\n\n### Notes:\n- Set `cursor` to 0 and `search_id` to an empty string for the first request.\n- Suitable for search aggregation pages, discovery modules, and recommendations.\n\n### Parameters:\n- keyword: Search keyword, e.g., "Artificial Intelligence"\n- cursor: Pagination cursor (0 for the first page, use the last response cursor for subsequent pages)\n- sort_type: Sorting method\n    - `0`: Comprehensive\n    - `1`: Most likes\n    - `2`: Latest\n- publish_time: Publish time filter\n    - `0`: Unlimited\n    - `1`: Last day\n    - `7`: Last week\n    - `180`: Last half year\n- filter_duration: Video duration filter\n    - `0`: Unlimited\n    - `0-1`: Within 1 minute\n    - `1-5`: 1 to 5 minutes\n    - `5-10000`: More than 5 minutes\n- content_type: Content type filter\n    - `0`: Unlimited\n    - `1`: Video\n    - `2`: Picture\n    - `3`: Article\n- search_id: Search ID used for pagination\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "Artificial Intelligence",\n    "cursor": 0,\n    "sort_type": "0",\n    "publish_time": "0",\n    "filter_duration": "0",\n    "content_type": "0",\n    "search_id": ""\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- `cursor`: Cursor for the next page\n- `has_more`: Whether there are more results (1=Yes, 0=No)\n- `business_data[]`: List of search result items\n  - `data_id`: Data ID\n  - `type`: Result type\n    - `1`: V...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_multi_search_api_v1_douyin_search_fetch_multi_search_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_multi_search",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
