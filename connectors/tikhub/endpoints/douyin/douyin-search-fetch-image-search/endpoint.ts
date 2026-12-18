// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch image search",
        summary: "Fetch image search",
        description:
            '### Purpose:\n- Fetch image-based search results from Douyin App.\n- Mainly returns posts containing image collections.\n\n### Notes:\n- Only image posts are returned. Suitable for gallery-style applications.\n- For the first request, set `cursor` to 0 and `search_id` to an empty string.\n- For pagination, use the `cursor` and `search_id` from the last response.\n\n### Parameters:\n- keyword: Search keyword, e.g., "cat"\n- cursor: Pagination cursor (0 for first request)\n- sort_type: Sorting method\n  - `0`: Comprehensive\n  - `1`: Most likes\n  - `2`: Latest\n- publish_time: Publish time filter\n  - `0`: Unlimited\n  - `1`: Last day\n  - `7`: Last week\n  - `180`: Last half year\n- filter_duration: Video duration filter\n  - `0`: Unlimited\n- content_type: Content type (Fixed to 2 for images)\n- search_id: Search ID for pagination\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "cat",\n    "cursor": 0,\n    "sort_type": "0",\n    "publish_time": "0",\n    "filter_duration": "0",\n    "content_type": "2",\n    "search_id": ""\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- `cursor`: Cursor for next page\n- `has_more`: Whether there are more results (1=Yes, 0=No)\n- `data[]`: List of image posts\n  - `aweme_info`:\n    - `aweme_id`: Content ID\n    - `desc`: Post description\n    - `create_time`: Creation timestamp\n    - `author`:\n      - `uid`: Author ID\n      - `nickname`: Nickname\n      - `is_verified`: Verified status\n      - `avatar_thumb.url_list`: Thumbnail...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_image_search_api_v1_douyin_search_fetch_image_search_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_image_search",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
