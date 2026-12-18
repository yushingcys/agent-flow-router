// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Search: Fetch video search V4",
        summary: "Fetch video search V4",
        description:
            '### Purpose:\n- Search videos by title/keyword (V4), with cursor pagination.\n- The keyword matches the video title; a video ID or a video share link can also be passed\n  to locate one specific video.\n\n### Notes:\n- This endpoint has no sorting, publish time, duration or content type filters —\n  only the keyword and pagination parameters.\n- Page size is fixed at 12 and cannot be changed.\n- Set `cursor` to 0 for the first request, then pass the `cursor` from the previous response.\n\n### Parameters:\n- keyword: Video title or keyword (required), e.g., "cat"\n- cursor: Pagination cursor (0 for the first request)\n\n### Request Body Example:\n```json\npayload = {\n    "keyword": "cat",\n    "cursor": 0\n}\n```\n\n### Response (common fields, actual response may contain more fields):\n- Matched video list; each item contains video ID, title, cover, duration, publish time\n  and interaction metrics\n- Pagination info (next `cursor`, whether more results are available)',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Search-API/fetch_video_search_v4_api_v1_douyin_search_fetch_video_search_v4_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/search/fetch_video_search_v4",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
