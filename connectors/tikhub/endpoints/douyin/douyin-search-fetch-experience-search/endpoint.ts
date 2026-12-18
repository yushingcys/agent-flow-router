// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch experience search",
        summary: "Fetch experience search",
        description:
            '### Purpose:\n- Fetch experience (knowledge/tutorial) content search results from Douyin App.\n- Retrieves video results related to knowledge sharing, tutorials, or tips based on the input keyword.\n\n### Notes:\n- This API focuses on experience-related videos and does not include other content types.\n- Set `cursor` to 0 and `search_id` to an empty string for the first request; for pagination, use the previous cursor and search_id.\n- The response includes rich information such as video details, author profile, background music, hashtags, video URLs, and engagement statistics.\n\n### Parameters:\n- keyword: Search keyword, e.g., "gaming guide"\n- cursor: Pagination cursor (0 for first page)\n- sort_type: Sorting method\n  - `0`: Comprehensive\n  - `1`: Most likes\n  - `2`: Latest\n- publish_time: Publish time filter\n  - `0`: Unlimited\n  - `1`: Last day\n  - `7`: Last week\n  - `180`: Last half year\n- filter_duration: Video duration filter\n  - `0`: Unlimited\n  - `0-1`: Within 1 minute\n  - `1-5`: 1 to 5 minutes\n  - `5-10000`: More than 5 minutes\n- content_type: Content type filter (usually fixed to video)\n- search_id: Search ID for pagination\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "gaming guide",\n    "cursor": 0,\n    "sort_type": 0,\n    "publish_time": 0,\n    "filter_duration": 0,\n    "content_type": 1,\n    "search_id": ""\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- business_data: List of business data blocks\n  - data_id: Data block ...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_experience_search_api_v1_douyin_search_fetch_experience_search_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_experience_search",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
