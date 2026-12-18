// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get brand initiative rank weekly",
        summary: "Get brand initiative rank weekly",
        description:
            "### Purpose:\n- Get brand initiative rank weekly data\n### Parameters:\n- brand_name/: Brand info\n- start_date/end_date: Date range in YYYYMMDD\n- app_name: Platform\n### Return:\n- Brand initiative ranking data for the week",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_brand_initiative_rank_weekly_api_v1_douyin_index_fetch_brand_initiative_rank_weekly_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_brand_initiative_rank_weekly",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
