// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Topic search suggest",
        summary: "Topic search suggest",
        description:
            "### Purpose:\n- Get topic search auto-complete suggestion list\n### Parameters:\n- keyword: Topic keyword\n- app_name: Platform, aweme=Douyin, toutiao=Toutiao\n### Return:\n- Matched topic list",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_topic_suggest_api_v1_douyin_index_fetch_topic_suggest_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_topic_suggest",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
