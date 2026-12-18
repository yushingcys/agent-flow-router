// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Lemon8 App: Get Editor's Picks of discover page",
        summary: "Get Editor's Picks of discover page",
        description:
            "### Purpose:\n- Get Editor's Picks of discover page\n### Return:\n- Editor's Picks",
        docsUrl:
            "https://api.tikhub.io/#/Lemon8-App-API/fetch_discover_tab_information_tabs_api_v1_lemon8_app_fetch_discover_tab_information_tabs_get",
        categories: ["lemon8"],
    },
    request: {
        method: "GET",
        path: "/api/v1/lemon8/app/fetch_discover_tab_information_tabs",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
