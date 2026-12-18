// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin App V3: Get Douyin brand hot search list detail data",
        summary: "Get Douyin brand hot search list detail data",
        description:
            "### Purpose:\n- Get Douyin brand hot search list detail data\n### Parameters:\n- category_id: Category id\n### Return:\n- Hot brand search list detail data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_hot_brand_search_api_v1_douyin_app_v3_fetch_brand_hot_search_list_detail_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_brand_hot_search_list_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
