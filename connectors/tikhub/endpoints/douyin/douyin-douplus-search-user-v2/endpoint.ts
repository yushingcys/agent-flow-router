// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin DouPlus: Search user V2",
        summary: "Search user V2",
        description:
            "### Purpose:\n- DOU+ user search V2, with cursor pagination and a search scope\n### Parameters:\n- keyword: Search keyword (required)\n- cursor: Pagination cursor, 0 for first page, then pass the cursor from the previous response\n- count: Page size, default 10\n- scope: Search scope, default 1\n### Return:\n- Matched result list plus pagination info",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/search_user_v2_api_v1_douyin_douplus_search_user_v2_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/douplus/search_user_v2" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
