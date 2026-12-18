// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Similar Column Recommend",
        summary: "Get Zhihu Similar Column Recommend",
        description:
            "### Purpose:\n- Get Zhihu Similar Column Recommend\n### Parameters:\n- article_id: Article ID\n- limit: Number of columns per page\n- offset: Offset\n### Returns:\n- Zhihu Similar Column Recommend",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_column_recommend_api_v1_zhihu_web_fetch_column_recommend_get",
        categories: ["zhihu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/zhihu/web/fetch_column_recommend",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
