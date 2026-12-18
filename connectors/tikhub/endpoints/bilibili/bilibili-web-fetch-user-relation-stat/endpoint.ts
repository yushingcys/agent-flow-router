// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Bilibili Web: Get user relation stat (following and followers)",
        summary: "Get user relation stat (following and followers)",
        description:
            "### Purpose:\n- Get user relation stat (following count and follower count)\n### Parameters:\n- uid: User UID\n### Return:\n- User relation stat data\n    - following: Following count\n    - follower: Follower count",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Web-API/fetch_user_relation_stat_api_v1_bilibili_web_fetch_user_relation_stat_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/web/fetch_user_relation_stat",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
