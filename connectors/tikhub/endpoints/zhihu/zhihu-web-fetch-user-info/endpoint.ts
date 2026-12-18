// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu User Info",
        summary: "Get Zhihu User Info",
        description:
            "### Purpose:\n- Get Zhihu User Info\n### Parameters:\n- user_url_token: User ID\n### Returns:\n- Zhihu User Info",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_user_info_api_v1_zhihu_web_fetch_user_info_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_user_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
