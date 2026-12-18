// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili App: Get bangumi tab",
        summary: "Get bangumi tab",
        description:
            "### Purpose:\n- Get bangumi tab (anime recommendations)\n### Return:\n- Bangumi tab data",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-App-API/fetch_bangumi_tab_api_v1_bilibili_app_fetch_bangumi_tab_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/app/fetch_bangumi_tab" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
