// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Query Douyin user basic information",
        summary: "Query Douyin user basic information",
        description:
            "### Purpose:\n- Query Douyin user basic information\n### Parameters:\n- cookie: User ttwid Cookie, acquisition method: call `/api/v1/douyin/web/generate_ttwid` interface to get.\n### Return:\n- User basic information",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_query_user_api_v1_douyin_web_fetch_query_user_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/web/fetch_query_user" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
