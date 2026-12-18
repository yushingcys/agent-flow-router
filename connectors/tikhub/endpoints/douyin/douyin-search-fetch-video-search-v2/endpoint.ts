// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch video search V2",
        summary: "Fetch video search V2",
        description:
            '### Purpose:\n- Fetch video search results from Douyin App using V2 API version.\n- Compared to V1, returns more detailed information including author details, multi-resolution video sources, and hashtags.\n\n### Notes:\n- Set `cursor` to 0 and `search_id` to an empty string for the first request.\n- The response contains rich video data, suitable for display, content scraping, or intelligent analysis.\n\n### Parameters:\n- keyword: Search keyword, e.g., "robot"\n- cursor: Pagination cursor (0 for the first page, use the last response cursor for subsequent pages)\n- sort_type: Sorting method\n    - `0`: Comprehensive\n    - `1`: Most likes\n    - `2`: Latest\n- publish_time: Publish time filter\n    - `0`: Unlimited\n    - `1`: Last day\n    - `7`: Last week\n    - `180`: Last half year\n- filter_duration: Video duration filter\n    - `0`: Unlimited\n    - `0-1`: Within 1 minute\n    - `1-5`: 1 to 5 minutes\n    - `5-10000`: More than 5 minutes\n- content_type: Content type filter\n    - `0`: Unlimited\n    - `1`: Video\n    - `2`: Picture\n    - `3`: Article\n- search_id: Search ID used for pagination(obtained from the last response)\n- backtrace: Backtrace identifier used for pagination(obtained from the last response)\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "robot",\n    "cursor": 0,\n    "sort_type": "0",\n    "publish_time": "0",\n    "filter_duration": "0",\n    "content_type": "0",\n    "search_id": "",\n    "backtrace": ""\n}\n```\n\n### Response (common fields, actual response may co...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_video_search_v2_api_v1_douyin_search_fetch_video_search_v2_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_video_search_v2",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
