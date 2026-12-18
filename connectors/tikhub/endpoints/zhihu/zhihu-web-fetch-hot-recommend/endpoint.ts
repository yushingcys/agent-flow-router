// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Hot Recommend",
        summary: "Get Zhihu Hot Recommend",
        description:
            "### Purpose:\n- Get Zhihu Hot Recommend\n### Parameters:\n- offset: Offset\n- page_number: Page Number\n- session_token: Session Token",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_hot_recommend_api_v1_zhihu_web_fetch_hot_recommend_get",
        categories: ["zhihu"],
    },
    request: { method: "GET", path: "/api/v1/zhihu/web/fetch_hot_recommend" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
