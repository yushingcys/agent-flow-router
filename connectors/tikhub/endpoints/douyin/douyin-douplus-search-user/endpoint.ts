// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin DouPlus: Search DOU+ user",
        summary: "Search DOU+ user",
        description:
            "### Purpose:\n- Search Douyin users in the DOU+ delivery context, by Douyin ID / nickname\n- Supports cursor pagination\n### Parameters:\n- keyword: Search keyword (Douyin ID / nickname) (required)\n- count: Number of results per page, default 20\n- cursor: Pagination cursor, 0 for first page, then pass the cursor from the previous response\n### Return:\n- Matched user list (nickname, Douyin ID, sec_uid, follower count, etc.) plus cursor / has_more",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/search_user_api_v1_douyin_douplus_search_user_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/douplus/search_user" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
