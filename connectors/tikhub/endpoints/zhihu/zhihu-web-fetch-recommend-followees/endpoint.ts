// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Zhihu Web: Get Zhihu Recommend Followees",
        summary: "Get Zhihu Recommend Followees",
        description:
            "### Purpose:\n- Get Zhihu Recommend Followees\n### Parameters:\n- None\n### Returns:\n- Zhihu Recommend Followees",
        docsUrl:
            "https://api.tikhub.io/#/Zhihu-Web-API/fetch_recommend_followees_api_v1_zhihu_web_fetch_recommend_followees_get",
        categories: ["zhihu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/zhihu/web/fetch_recommend_followees",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
