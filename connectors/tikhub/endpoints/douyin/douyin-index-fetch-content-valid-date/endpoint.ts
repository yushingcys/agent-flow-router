// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get content valid date",
        summary: "Get content valid date",
        description:
            "### Purpose:\n- Get valid date range for the creation guide section",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_content_valid_date_api_v1_douyin_index_fetch_content_valid_date_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/index/fetch_content_valid_date",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
