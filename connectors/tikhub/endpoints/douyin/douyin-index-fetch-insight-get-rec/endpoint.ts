// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get related insight recommendations",
        summary: "Get related insight recommendations",
        description:
            '### Purpose:\n- Get related insight recommendations based on a current report ID\n- Typically used for the "Related" module on a report detail page\n### Parameters:\n- report_id: ID of the report currently being viewed (from fetch_report_search\n    or fetch_insight_recommend)\n### Return:\n- List of related recommended reports (id, title, cover, publish time, etc.)',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_insight_get_rec_api_v1_douyin_index_fetch_insight_get_rec_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/index/fetch_insight_get_rec",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
