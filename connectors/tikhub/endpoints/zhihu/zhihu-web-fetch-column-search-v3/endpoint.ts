// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Column Search V3",
        summary: "Get Zhihu Column Search V3",
        description:
            "### Purpose:\n- Get Zhihu Column Search V3\n### Parameters:\n- keyword: Search Keywords\n- offset: Offset\n- limit: Number of columns per page\n- search_hash_id: Search Hash ID\n### Returns:\n- Zhihu Column Search V3",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_column_search_v3_api_v1_zhihu_web_fetch_column_search_v3_get",
        categories: ["zhihu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/zhihu/web/fetch_column_search_v3",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
