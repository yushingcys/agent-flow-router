// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Lemon8 App: Get main content of discover page",
        summary: "Get main content of discover page",
        description:
            "### Purpose:\n- Get main content of discover page\n### Return:\n- Main content",
        docsUrl:
            "https://api.tikhub.io/#/Lemon8-App-API/fetch_discover_tab_api_v1_lemon8_app_fetch_discover_tab_get",
        categories: ["lemon8"],
    },
    request: { method: "GET", path: "/api/v1/lemon8/app/fetch_discover_tab" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
