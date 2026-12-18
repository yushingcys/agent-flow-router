// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch search keyword suggestions",
        summary: "Fetch search keyword suggestions",
        description:
            '### Purpose:\n- Fetch keyword suggestion results from Douyin App.\n- Based on the user\'s input, returns a list of recommended search keywords to improve search experience.\n\n### Notes:\n- Typically used for real-time keyword suggestions in the search box.\n- The returned suggestions are scored and sorted internally by Douyin\'s recommendation system.\n\n### Parameters:\n- keyword: Input keyword, e.g., "Artificial Intelligence"\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "Artificial Intelligence"\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- `status_code`: Status code (0 means success)\n- `status_msg`: Response message (usually empty)\n- `rid`: Request ID\n- `sug_list[]`: List of suggested search keywords\n  - `content`: Suggested keyword (e.g., "AI software free download")\n  - `sug_type`: Suggestion type (usually empty, reserved field)\n  - `pos[]`: Position marking\n    - `begin`: Begin character position\n    - `end`: End character position\n  - `word_record`:\n    - `group_id`: Suggestion group ID\n    - `words_position`: Position in the current suggestion list\n    - `words_content`: The word content (same as `content`)\n    - `words_source`: Word source (typically "sug")\n  - `extra_info`:\n    - `client_server_extra`: Extra client-server config (JSON string)\n    - `poi_id`: Related POI ID (usually empty)\n    - `search_params`: Search parameters (with recommendation scores)\n- `words_query_record`:\n  - `info`: Additional info (usually empty...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_search_suggest_api_v1_douyin_search_fetch_search_suggest_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_search_suggest",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
