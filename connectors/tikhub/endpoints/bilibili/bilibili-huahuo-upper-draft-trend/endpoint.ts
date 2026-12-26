// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get creator video metric trends",
        summary: "Get creator video metric trends",
        description:
            "### Purpose:\n- Analyze changes in a creator's video views, engagement, or watch-time metrics.\n\n### Parameters:\n- `upper_mid`: Required creator UID.\n- `trend_type`: Metric type: `3` views, `4` likes, `5` comments,\n  `6` danmaku comments, or `7` watch time. Defaults to `3`.\n\n### Returns:\n- Metric trend series, median, minimum and maximum values, plus per-video details.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/upper_draft_trend_api_v1_bilibili_huahuo_upper_draft_trend_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/upper_draft_trend",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
