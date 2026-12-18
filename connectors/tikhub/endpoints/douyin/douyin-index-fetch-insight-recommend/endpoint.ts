// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get recommended insight reports",
        summary: "Get recommended insight reports",
        description:
            "### Purpose:\n- Get the list of recommended trend insight reports on the home page",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_insight_recommend_api_v1_douyin_index_fetch_insight_recommend_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/index/fetch_insight_recommend",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
