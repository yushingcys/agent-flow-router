// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Search Suggest",
        summary: "Get Zhihu Search Suggest",
        description:
            "### Purpose:\n- Get Zhihu Search Suggest\n### Parameters:\n- keyword: Search Keywords\n### Returns:\n- Zhihu Search Suggest",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_search_suggest_api_v1_zhihu_web_fetch_search_suggest_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_search_suggest" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
