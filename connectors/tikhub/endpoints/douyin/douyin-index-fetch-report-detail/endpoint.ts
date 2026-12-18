// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get report detail",
        summary: "Get report detail",
        description:
            "### Purpose:\n- Get full detail of a trend insight report\n- Includes title, cover, publish time, business tags, content body, image assets,\n  and PDF download links\n### Parameters:\n- report_id: Report ID (string), obtained from fetch_report_search or\n    fetch_insight_recommend results\n### Return:\n- Full report data: title, cover, publish_time, business, content, images, pdf_url, etc.",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_report_detail_api_v1_douyin_index_fetch_report_detail_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/index/fetch_report_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
