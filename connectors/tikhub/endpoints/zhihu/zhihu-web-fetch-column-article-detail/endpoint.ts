// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Column Article Detail",
        summary: "Get Zhihu Column Article Detail",
        description:
            "### Purpose:\n- Get Zhihu Column Article Detail\n### Parameters:\n- article_id: Article ID\n### Returns:\n- Zhihu Column Article Detail",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_column_article_detail_api_v1_zhihu_web_fetch_column_article_detail_get",
        categories: ["zhihu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/zhihu/web/fetch_column_article_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
