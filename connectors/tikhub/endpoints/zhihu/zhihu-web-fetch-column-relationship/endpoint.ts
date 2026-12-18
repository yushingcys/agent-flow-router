// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Column Article Relationship",
        summary: "Get Zhihu Column Article Relationship",
        description:
            "### Purpose:\n- Get Zhihu Column Relationship\n### Parameters:\n- article_id: Article ID\n### Returns:\n- Zhihu Column Relationship",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_column_relationship_api_v1_zhihu_web_fetch_column_relationship_get",
        categories: ["zhihu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/zhihu/web/fetch_column_relationship",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
