// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch image-text search V3",
        summary: "Fetch image-text search V3",
        description:
            '### Purpose:\n- Fetch image-text content search results from Douyin App.\n- Returns posts with multiple images (aweme_type=68), suitable for gallery-style applications.\n\n### Notes:\n- This endpoint uses a different data source than `fetch_image_search`, results may vary.\n- Recommended for scenarios requiring high-quality image-text content.\n- For the first request, set `cursor` to 0 and `search_id` to an empty string.\n- For pagination, use the `cursor` and `search_id` from the last response.\n- Returns approximately 12 items per page.\n\n### Parameters:\n- keyword: Search keyword, e.g., "food"\n- cursor: Pagination cursor (0 for first request)\n- search_id: Search ID for pagination (use value from previous response)\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "food",\n    "cursor": 0,\n    "search_id": ""\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- `status_code`: Status code (0=success)\n- `business_data[]`: Image-text content list\n  - `data`:\n    - `aweme_list[]`: Content list\n      - `aweme_id`: Content ID\n      - `aweme_type`: Content type (68=image-text)\n      - `desc`: Post description\n      - `create_time`: Creation timestamp\n      - `author`:\n        - `uid`: Author ID\n        - `nickname`: Nickname\n        - `avatar_thumb.url_list`: Thumbnail avatar URLs\n      - `image_post_info`:\n        - `images[]`: Image list\n          - `url_list`: Image URLs array\n          - `width`: Width (pixels)\n          - `height`: Height (pixel...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_image_search_v3_api_v1_douyin_search_fetch_image_search_v3_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_image_search_v3",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
