// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get creator video performance",
        summary: "Get creator video performance",
        description:
            "### Purpose:\n- Summarize a creator's content mix and traffic performance over a selected period.\n\n### Parameters:\n- `upper_mid`: Required creator UID.\n- `day_range`: Period: `1` last 30 days, `2` last 90 days, or `3` last\n  180 days. Defaults to `3`.\n\n### Returns:\n- Video-category distribution, duration distribution, traffic-source\n  distribution, and related aggregate metrics.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/upper_draft_performance_api_v1_bilibili_huahuo_upper_draft_performance_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/upper_draft_performance",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
