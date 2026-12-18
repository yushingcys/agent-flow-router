// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Column Comment Config",
        summary: "Get Zhihu Column Comment Config",
        description:
            "### Purpose:\n- Get Zhihu Column Comment Config\n### Parameters:\n- article_id: Article ID\n### Returns:\n- Zhihu Column Comment Config",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_column_comment_config_api_v1_zhihu_web_fetch_column_comment_config_get",
        categories: ["zhihu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/zhihu/web/fetch_column_comment_config",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
