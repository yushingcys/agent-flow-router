// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu User Followers",
        summary: "Get Zhihu User Followers",
        description:
            "### Purpose:\n- Get Zhihu User Followers\n### Parameters:\n- user_url_token: User ID\n- offset: Offset\n- limit: Number of users per page\n### Returns:\n- Zhihu User Followers",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_user_followers_api_v1_zhihu_web_fetch_user_followers_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_user_followers" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
