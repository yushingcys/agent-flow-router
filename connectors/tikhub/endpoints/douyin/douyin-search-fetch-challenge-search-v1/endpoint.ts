// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch hashtag search V1",
        summary: "Fetch hashtag search V1",
        description:
            '### Purpose:\n- Fetch hashtag/challenge search results from Douyin App.\n- Returns related hashtag topics including name, view count, participants, and cover images.\n\n### Notes:\n- Only hashtag type content is returned.\n- Set `cursor` to 0 and `search_id` to an empty string for the first request.\n- For pagination, use `cursor` and `search_id` from the last response.\n\n### Parameters:\n- keyword: Search keyword, e.g., "food"\n- cursor: Pagination cursor (0 for first request)\n- sort_type: Sorting method\n    - `0`: Comprehensive\n    - `1`: Most likes\n    - `2`: Latest\n- publish_time: Publish time filter\n    - `0`: Unlimited\n    - `1`: Last day\n    - `7`: Last week\n    - `180`: Last half year\n- filter_duration: Video duration filter\n    - `0`: Unlimited\n    - `0-1`: Under 1 minute\n    - `1-5`: 1-5 minutes\n    - `5-10000`: Over 5 minutes\n- content_type: Content type filter\n    - `0`: Unlimited\n    - `1`: Video\n    - `2`: Image\n    - `3`: Article\n- search_id: Search ID for pagination\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "food",\n    "cursor": 0,\n    "sort_type": "0",\n    "publish_time": "0",\n    "filter_duration": "0",\n    "content_type": "0",\n    "search_id": ""\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- `cursor`: Cursor for next page\n- `has_more`: Whether more results are available (1=Yes, 0=No)\n- `challenge_list[]`: List of hashtags\n  - `challenge_info`:\n    - `cid`: Challenge ID\n    - `cha_name`: Challenge name (e.g., "#...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_challenge_search_v1_api_v1_douyin_search_fetch_challenge_search_v1_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_challenge_search_v1",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
