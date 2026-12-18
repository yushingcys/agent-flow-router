// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch live search V2",
        summary: "Fetch live search V2",
        description:
            '### Purpose:\n- Search live rooms by Douyin ID or nickname (V2), with cursor pagination.\n- Best suited for locating a specific streamer\'s live room rather than searching live\n  content by topic keyword.\n\n### Notes:\n- `keyword` matches the streamer\'s Douyin ID or nickname; a content keyword (e.g., "games")\n  usually returns no result.\n- This endpoint has no sorting, publish time or duration filters.\n- Page size is fixed at 10 and cannot be changed.\n- Set `cursor` to 0 for the first request, then pass the `cursor` from the previous response.\n\n### Parameters:\n- keyword: Douyin ID or nickname (required), e.g., "小耳朵"\n- cursor: Pagination cursor (0 for the first request)\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "小耳朵",\n    "cursor": 0\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- Matched live room list; each item contains the streamer\'s nickname, Douyin ID, avatar,\n  room ID and live status\n- Pagination info (next `cursor`, whether more results are available)',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_live_search_v2_api_v1_douyin_search_fetch_live_search_v2_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_live_search_v2",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
