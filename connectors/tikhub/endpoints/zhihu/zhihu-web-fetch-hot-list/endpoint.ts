// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Hot List",
        summary: "Get Zhihu Hot List",
        description:
            "### Purpose:\n- Get Zhihu Hot List\n### Parameters:\n- limit: Number of articles per page\n- desktop: Is it a desktop\n### Returns:\n- Zhihu Hot List",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_hot_list_api_v1_zhihu_web_fetch_hot_list_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_hot_list" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
