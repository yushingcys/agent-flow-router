// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin App V3: Get series detail",
        summary: "Get series detail",
        description:
            "### Purpose:\n- Get series/playlet detail information\n### Parameters:\n- series_id: Series id\n### Return:\n- Series detail data\n### Note:\n- This interface returns detailed information of the series, including:\n    - Series name, description, cover\n    - Author information\n    - Total episodes, update status\n    - Play count, collection count and other statistics\n    - Payment information (if any)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_series_detail_api_v1_douyin_app_v3_fetch_series_detail_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_series_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
