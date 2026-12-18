// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get brand trend lines",
        summary: "Get brand trend lines",
        description:
            "### Purpose:\n- Get brand trend lines data (popularity over time)\n### Parameters:\n- brand_name: Brand info\n- start_date/end_date: Date range in YYYYMMDD\n- app_name: Platform\n### Return:\n- Brand popularity trend line data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_brand_lines_api_v1_douyin_index_fetch_brand_lines_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/index/fetch_brand_lines" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
