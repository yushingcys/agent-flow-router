// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin App V3: Get Douyin brand hot search list data",
        summary: "Get Douyin brand hot search list data",
        description:
            "### Purpose:\n- Get Douyin brand hot search category data\n### Return:\n- Hot brand search category data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_hot_brand_search_category_api_v1_douyin_app_v3_fetch_brand_hot_search_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_brand_hot_search_list",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
