// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Column Articles",
        summary: "Get Zhihu Column Articles",
        description:
            "### Purpose:\n- Get Zhihu Column Articles\n### Parameters:\n- column_id: Column ID\n- limit: Number of articles per page\n- offset: Offset\n### Returns:\n- Zhihu Column Articles",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_column_articles_api_v1_zhihu_web_fetch_column_articles_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_column_articles" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
