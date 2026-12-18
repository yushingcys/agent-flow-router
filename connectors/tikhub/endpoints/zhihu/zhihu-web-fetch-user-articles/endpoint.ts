// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu User Articles",
        summary: "Get Zhihu User Articles",
        description:
            "### Purpose:\n- Get Zhihu User Articles\n### Parameters:\n- user_url_token: User ID\n- offset: Offset\n- limit: Number of articles per page\n- sort_type: Sort Type\n    - created Sort by creation time\n    - voteups Sort by vote ups\n### Returns:\n- Zhihu User Articles",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_user_articles_api_v1_zhihu_web_fetch_user_articles_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_user_articles" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
