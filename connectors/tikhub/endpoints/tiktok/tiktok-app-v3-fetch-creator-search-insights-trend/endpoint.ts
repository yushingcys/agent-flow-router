// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Creator Search Insights Trend",
        summary: "Creator Search Insights Trend",
        description:
            '### Purpose:\n- Get creator search insights trend data, including search popularity by region and time\n### Parameters:\n- query_id_str: Query ID, obtained from fetch_creator_search_insights response\n- from_tab_path: From tab path, default "TRENDING,TOPICS"\n- query_analysis_required: Whether query analysis is required, default True\n### Return:\n- Search trend data, including regional popularity, time trends, etc.',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_creator_search_insights_trend_api_v1_tiktok_app_v3_fetch_creator_search_insights_trend_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_creator_search_insights_trend",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
