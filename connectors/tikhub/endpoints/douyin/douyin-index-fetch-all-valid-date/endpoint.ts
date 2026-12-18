// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get all valid dates",
        summary: "Get all valid dates",
        description:
            "### Purpose:\n- Get the latest valid dates for each data type in Douyin Index\n### Return:\n- Contains latest available daily/weekly/monthly dates for keyword, brand, topic dimensions",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_all_valid_date_api_v1_douyin_index_fetch_all_valid_date_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/index/fetch_all_valid_date",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
