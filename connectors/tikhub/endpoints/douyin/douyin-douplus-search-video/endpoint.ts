// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin DouPlus: Search videos (by title)",
        summary: "Search videos (by title)",
        description:
            "### Purpose:\n- Search DOU+ videos by title/keyword, with cursor pagination\n### Parameters:\n- keyword: Video title or keyword (required)\n- cursor: Pagination cursor, 0 for first page, then pass the cursor from the previous response\n- count: Page size, default 12\n### Return:\n- Matched video list plus pagination info",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/search_video_api_v1_douyin_douplus_search_video_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/douplus/search_video" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
