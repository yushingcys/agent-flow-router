// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch general search V1",
        summary: "Fetch general search V1",
        description:
            '### Purpose:\n- Fetch search results from Douyin App\'s general search tab (not standalone video search).\n- Supports filtering by keyword, sort type, publish time, video duration, and content type.\n- Supports pagination through `cursor`, `search_id`, and `backtrace`.\n\n### Notes:\n- Set `cursor` to 0, `search_id` and `backtrace` to empty strings for the first request.\n- For pagination, obtain `cursor`, `search_id`, and `backtrace` values from the previous response.\n- The response contains rich information including video details, author info, music, hashtags, playback info, and interaction metrics.\n\n### Parameters:\n- keyword: Search keyword, e.g., "cat"\n- cursor: Pagination cursor (0 for the first page, use the last response cursor for subsequent pages)\n- sort_type: Sorting method\n    - `0`: Comprehensive\n    - `1`: Most likes\n    - `2`: Latest\n- publish_time: Publish time filter\n    - `0`: Unlimited\n    - `1`: Last day\n    - `7`: Last week\n    - `180`: Last half year\n- filter_duration: Video duration filter\n    - `0`: Unlimited\n    - `0-1`: Within 1 minute\n    - `1-5`: 1 to 5 minutes\n    - `5-10000`: More than 5 minutes\n- content_type: Content type filter\n    - `0`: Unlimited\n    - `1`: Video\n    - `2`: Picture\n    - `3`: Article\n- search_id: Search ID (empty for first request, obtained from previous response for pagination)\n- backtrace: Backtrace identifier (empty for first request, obtained from previous response for pagination)\n\n### Request Body Example:\n```json\npayload = ...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_general_search_v1_api_v1_douyin_search_fetch_general_search_v1_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_general_search_v1",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
