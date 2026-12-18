// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Toutiao App: Get information of specified article",
        summary: "Get information of specified article",
        description:
            "### Purpose:\n- Get information of specified post\n### Parameters:\n- group_id: Post ID, can be obtained from the link\n    - For example: https://www.toutiao.com/article/7450114952884503059/\n### Return:\n- Post information",
        docsUrl:
            "https://api.tikhub.io/#/Toutiao-App-API/get_article_info_api_v1_toutiao_app_get_article_info_get",
        categories: ["news-search", "toutiao"],
    },
    request: { method: "GET", path: "/api/v1/toutiao/app/get_article_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
