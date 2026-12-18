// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get valid date for relation",
        summary: "Get valid date for relation",
        description:
            "### Purpose:\n- Get valid date range for the relation analysis feature\n### Return:\n- Start and end available dates for relation analysis",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_valid_date_for_relation_api_v1_douyin_index_fetch_valid_date_for_relation_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/index/fetch_valid_date_for_relation",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
