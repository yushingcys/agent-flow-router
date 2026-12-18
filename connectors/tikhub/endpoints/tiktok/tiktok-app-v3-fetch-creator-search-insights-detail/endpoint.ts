// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Creator Search Insights Detail",
        summary: "Creator Search Insights Detail",
        description:
            "### Purpose:\n- Get creator search insights detail data, used to query search statistics for specific query\n### Parameters:\n- query_id_str: Query ID, obtained from fetch_creator_search_insights response\n- time_range: Time range, options:\n    - past_7_days: Past 7 days\n    - past_30_days: Past 30 days (default)\n    - past_60_days: Past 60 days\n    - past_6_months: Past 6 months\n    - custom: Custom range (requires start_date and end_date, cannot exceed 6 months)\n- start_date: Start timestamp (seconds), only for custom range\n- end_date: End timestamp (seconds), only for custom range\n- dimension_list: Dimension list, separated by comma, options: gender, age, country\n### Return:\n- Search insights detail data, including search trends, user demographics, etc.",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_creator_search_insights_detail_api_v1_tiktok_app_v3_fetch_creator_search_insights_detail_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_creator_search_insights_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
