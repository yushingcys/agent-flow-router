// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin DouPlus: Delivery analysis trend graph",
        summary: "Delivery analysis trend graph",
        description:
            "### Purpose:\n- DOU+ delivery analysis trend graph (metric curves over time); account/video/live by query.analysisType\n- **Requires a valid www.douyin.com web Cookie**\n### Parameters (query passthrough):\n- Same fields as overview, plus dimension (time aggregation, e.g. 1)\n### Return:\n- Trend graph data (metric values per time point)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/fetch_analyse_graph_api_v1_douyin_douplus_fetch_analyse_graph_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/douplus/fetch_analyse_graph",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
