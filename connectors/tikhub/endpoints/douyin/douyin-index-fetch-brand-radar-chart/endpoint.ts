// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get brand radar chart",
        summary: "Get brand radar chart",
        description:
            "### Purpose:\n- Get brand radar chart data (multi-dimensional scores)\n### Parameters:\n- brand_name: Brand name\n- start_date/end_date: Date range in YYYYMMDD\n- app_name: Platform selection\n### Return:\n- Brand multi-dimensional radar chart data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_brand_radar_chart_api_v1_douyin_index_fetch_brand_radar_chart_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_brand_radar_chart",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
