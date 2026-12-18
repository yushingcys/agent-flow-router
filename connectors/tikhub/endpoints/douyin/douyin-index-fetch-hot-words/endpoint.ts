// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get hot words",
        summary: "Get hot words",
        description:
            "### Purpose:\n- Get current hot search keywords list\n### Parameters:\n- app_name: Platform, aweme=Douyin, toutiao=Toutiao\n### Return:\n- Keyword name, search index, growth rate, etc.",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_hot_words_api_v1_douyin_index_fetch_hot_words_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/index/fetch_hot_words" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
