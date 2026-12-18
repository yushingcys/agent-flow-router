// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili App: Get cinema tab",
        summary: "Get cinema tab",
        description:
            "### Purpose:\n- Get cinema tab (movies/TV recommendations)\n### Return:\n- Cinema tab data",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-App-API/fetch_cinema_tab_api_v1_bilibili_app_fetch_cinema_tab_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/app/fetch_cinema_tab" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
