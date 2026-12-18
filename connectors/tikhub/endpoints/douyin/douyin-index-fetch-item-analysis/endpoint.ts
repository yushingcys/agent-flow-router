// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get video comparison analysis",
        summary: "Get video comparison analysis",
        description:
            "### Purpose:\n- Get comparison analysis for a video (performance vs. similar videos / benchmark)\n### Parameters:\n- item_id: Video ID (Douyin aweme id, numeric string)\n- start_date/end_date: Date range in YYYYMMDD\n### Return:\n- Comparison analysis of the video against reference targets across dimensions",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_item_analysis_api_v1_douyin_index_fetch_item_analysis_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_item_analysis",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
