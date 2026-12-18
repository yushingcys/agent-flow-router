// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Search Recommend",
        summary: "Get Zhihu Search Recommend",
        description:
            "### Purpose:\n- Get Zhihu Search Recommend\n### Parameters:\n- None\n### Returns:\n- Zhihu Search Recommend",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_search_recommend_api_v1_zhihu_web_fetch_search_recommend_get",
        categories: ["zhihu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/zhihu/web/fetch_search_recommend",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
