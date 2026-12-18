// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Daren search suggest",
        summary: "Daren search suggest",
        description:
            "### Purpose:\n- Search for daren/creators, get suggestion list\n### Parameters:\n- keyword: Daren nickname keyword\n- total: Return count, default 20\n### Return:\n- Matched daren list (includes user ID, nickname, avatar, follower count, etc.)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_daren_sug_great_user_list_api_v1_douyin_index_fetch_daren_sug_great_user_list_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_daren_sug_great_user_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
