// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch video search V1",
        summary: "Fetch video search V1",
        description:
            '### Purpose:\n- Fetch video content search results from Douyin App based on a keyword.\n- This API is focused on video search results only.\n\n### Notes:\n- Set `cursor` to 0 and `search_id` to an empty string for the first request.\n- Each returned video includes rich details: author, video info, music, statistics, etc.\n- Also returns a set of suggested keywords (`guide_search_words`) for user guidance.\n\n### Parameters:\n- keyword: Search keyword, e.g., "Artificial Intelligence"\n- cursor: Pagination cursor (0 for the first page, use the last response cursor for subsequent pages)\n- sort_type: Sorting method\n    - `0`: Comprehensive\n    - `1`: Most likes\n    - `2`: Latest\n- publish_time: Publish time filter\n    - `0`: Unlimited\n    - `1`: Last day\n    - `7`: Last week\n    - `180`: Last half year\n- filter_duration: Video duration filter\n    - `0`: Unlimited\n    - `0-1`: Within 1 minute\n    - `1-5`: 1 to 5 minutes\n    - `5-10000`: More than 5 minutes\n- content_type: Content type filter\n    - `0`: Unlimited\n    - `1`: Video\n    - `2`: Picture\n    - `3`: Article\n- search_id: Search ID used for pagination(obtained from the last response)\n- backtrace: Backtrace identifier used for pagination(obtained from the last response)\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "Artificial Intelligence",\n    "cursor": 0,\n    "sort_type": "0",\n    "publish_time": "0",\n    "filter_duration": "0",\n    "content_type": "0",\n    "search_id": "",\n    "backtrace": ""\n}\n```\n\n### Response ...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_video_search_v1_api_v1_douyin_search_fetch_video_search_v1_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_video_search_v1",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
