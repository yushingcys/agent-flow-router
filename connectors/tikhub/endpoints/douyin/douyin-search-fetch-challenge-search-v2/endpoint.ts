// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch hashtag search V2",
        summary: "Fetch hashtag search V2",
        description:
            '### Purpose:\n- Fetch hashtag/challenge search results from Douyin App using V2 API.\n- Supports searching by keyword and returns detailed challenge information, including name, cover image, view count, and participant count.\n\n### Notes:\n- This API focuses on searching challenges (hashtags), not including videos or live streams.\n- Set `cursor` to 0 and `search_id` to an empty string for the first request. For pagination, use the cursor and search_id from the last response.\n\n### Parameters:\n- keyword: Search keyword, e.g., "game"\n- cursor: Pagination cursor (0 for first request)\n- sort_type: Sorting method\n    - `0`: Comprehensive\n    - `1`: Most likes\n    - `2`: Latest\n- publish_time: Publish time filter\n    - `0`: Unlimited\n    - `1`: Last day\n    - `7`: Last week\n    - `180`: Last half year\n- filter_duration: Video duration filter\n    - `0`: Unlimited\n    - `0-1`: Under 1 minute\n    - `1-5`: 1-5 minutes\n    - `5-10000`: Over 5 minutes\n- content_type: Content type filter\n    - `0`: Unlimited\n    - `1`: Video\n    - `2`: Image\n    - `3`: Article\n- search_id: Search ID for pagination\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "game",\n    "cursor": 0,\n    "sort_type": "0",\n    "publish_time": "0",\n    "filter_duration": "0",\n    "content_type": "0",\n    "search_id": ""\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- `business_data` (list of hashtag search results)\n  - `data_id`: Unique identifier for the result\n  - `type`: Data...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_challenge_search_v2_api_v1_douyin_search_fetch_challenge_search_v2_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_challenge_search_v2",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
