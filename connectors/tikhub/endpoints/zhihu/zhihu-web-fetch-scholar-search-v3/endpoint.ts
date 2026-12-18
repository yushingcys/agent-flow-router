// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody, zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Scholar Search V3",
        summary: "Get Zhihu Scholar Search V3",
        description:
            "### Purpose:\n- Get Zhihu Scholar Search V3\n### Parameters:\n- keyword: Search Keywords\n- offset: Offset\n- limit: Number of papers per page\n- filter_fields: Filter Fields\n### Returns:\n- Zhihu Scholar Search V3",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_scholar_search_v3_api_v1_zhihu_web_fetch_scholar_search_v3_post",
        categories: ["zhihu"],
    },
    request: {
        method: "POST",
        path: "/api/v1/zhihu/web/fetch_scholar_search_v3",
    },
    input: { schema: { queryParams: zQuery, body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
