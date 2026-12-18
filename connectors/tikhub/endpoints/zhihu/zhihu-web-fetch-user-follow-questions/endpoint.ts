// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu User Follow Questions",
        summary: "Get Zhihu User Follow Questions",
        description:
            "### Purpose:\n- Get Zhihu User Follow Questions\n### Parameters:\n- user_url_token: User ID\n- offset: Offset\n- limit: Number of questions per page\n### Returns:\n- Zhihu User Follow Questions",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_user_follow_questions_api_v1_zhihu_web_fetch_user_follow_questions_get",
        categories: ["zhihu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/zhihu/web/fetch_user_follow_questions",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
