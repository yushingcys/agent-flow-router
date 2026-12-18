// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin DouPlus: Delivery analysis detail",
        summary: "Delivery analysis detail",
        description:
            "### Purpose:\n- DOU+ delivery analysis detail (per-order / per-item metric list with paging & sorting); account/video/live by query.analysisType\n- **Requires a valid www.douyin.com web Cookie**\n### Parameters (query passthrough):\n- Same fields as overview, plus page, limit, orderByMetric (e.g. create_time), orderByType\n### Return:\n- Detail list data (with pagination)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/fetch_analyse_detail_api_v1_douyin_douplus_fetch_analyse_detail_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/douplus/fetch_analyse_detail",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
