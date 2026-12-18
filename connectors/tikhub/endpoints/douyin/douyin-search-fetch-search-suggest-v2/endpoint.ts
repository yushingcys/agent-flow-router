// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Search: Fetch search keyword suggestions V2",
        summary: "Fetch search keyword suggestions V2",
        description:
            '### Purpose:\n- Fetch Douyin search keyword suggestions (V2).\n- Returns suggested keywords for the entered prefix, for real-time search-box completion.\n\n### Notes:\n- The number of suggestions is decided by Douyin and cannot be specified.\n- `history_words` is optional; passing the user\'s previous search words (comma separated)\n  affects the ranking of the suggestions.\n- Compared with V1, V2 returns a plain `words` list directly, no extraction needed.\n\n### Parameters:\n- keyword: The entered keyword, e.g., "Artificial Intelligence"\n- history_words: Optional history search words, e.g., "cat,food"\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "Artificial Intelligence",\n    "history_words": ""\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- `words[]`: Plain list of suggested keywords (enough for most use cases)\n- `items[]`: Full suggestion entries, use when highlight positions or sources are needed\n  - `content`: Suggested keyword\n  - `pos[]`: Matched position (`begin` / `end` character positions)\n  - `word_record`: Word record (`group_id`, `words_source`, etc.)\n  - `extra_info`: Extra information\n- `virtual[]`: Virtual suggestion list (only for some keywords)\n- `empty_reason`: Why the suggestion list is empty (only returned when there is no result)',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_search_suggest_v2_api_v1_douyin_search_fetch_search_suggest_v2_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_search_suggest_v2",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
