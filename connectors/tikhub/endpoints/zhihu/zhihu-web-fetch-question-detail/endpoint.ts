// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Question Detail",
        summary: "Get Zhihu Question Detail",
        description:
            "### Purpose:\n- Get Zhihu Question Detail (title / description / stats / topics, etc.)\n### Parameters:\n- question_id: Question ID\n### Returns:\n- Zhihu Question Detail",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_question_detail_api_v1_zhihu_web_fetch_question_detail_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_question_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
