// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get Douyin hot search results",
        summary: "Get Douyin hot search results",
        description:
            "### Purpose:\n- Get Douyin hot search results\n### Return:\n- Hot search results",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_hot_search_result_api_v1_douyin_web_fetch_hot_search_result_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_hot_search_result",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
