// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Daren compare users",
        summary: "Daren compare users",
        description:
            "### Purpose:\n- Compare trend data of multiple daren/creators (follower growth, engagement, etc.)\n### Parameters:\n- user_list: Daren uid list, comma separated, **max 5**\n- days: Comparison period, only 7 or 30\n### Return:\n- Trend data comparison for each daren in the specified period",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_daren_compare_users_stable_api_v1_douyin_index_fetch_daren_compare_users_stable_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_daren_compare_users_stable",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
