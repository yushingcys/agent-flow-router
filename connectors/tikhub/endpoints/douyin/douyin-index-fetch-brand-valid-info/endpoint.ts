// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get brand index",
        summary: "Get brand index",
        description:
            "### Purpose:\n- Get brand valid info and brand index data\n### Parameters:\n- keyword_list: Brand name list, comma separated\n### Return:\n- Brand index, available date range, etc.",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_brand_valid_info_api_v1_douyin_index_fetch_brand_valid_info_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_brand_valid_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
