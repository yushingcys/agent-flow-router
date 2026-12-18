// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch music search",
        summary: "Fetch music search",
        description:
            '### Purpose:\n- Fetch music content search results from Douyin App.\n- Supports filtering by keyword, sort type, etc.\n\n### Notes:\n- This API focuses on music content search, excluding other types.\n- Set `cursor` to 0 and `search_id` to an empty string for the first request.\n- Response includes music basic info, artist info, covers, play URLs, tags, etc.\n\n### Parameters:\n- keyword: Search keyword, e.g., "game background music"\n- cursor: Pagination cursor (0 for first request)\n- sort_type: Sorting method\n    - `0`: Comprehensive\n    - `1`: Most likes\n    - `2`: Latest\n- publish_time: Publish time filter\n    - `0`: Unlimited\n    - `1`: Last day\n    - `7`: Last week\n    - `180`: Last half year\n- filter_duration: Video duration filter\n    - `0`: Unlimited\n    - `0-1`: Under 1 minute\n    - `1-5`: 1 to 5 minutes\n    - `5-10000`: Over 5 minutes\n- content_type: Content type filter\n    - `0`: Unlimited\n    - `1`: Video\n    - `2`: Image\n    - `3`: Article\n- search_id: Search ID for pagination\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "game background music",\n    "cursor": 0,\n    "sort_type": "0",\n    "publish_time": "0",\n    "filter_duration": "0",\n    "content_type": "0",\n    "search_id": ""\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- `music`: List of music search results\n  - `id_str`: Music ID (as string)\n  - `title`: Music title\n  - `author`: Music author\'s nickname\n  - `album`: Album name (if any)\n  - `play_url.url_list`: List...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_music_search_api_v1_douyin_search_fetch_music_search_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_music_search",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
