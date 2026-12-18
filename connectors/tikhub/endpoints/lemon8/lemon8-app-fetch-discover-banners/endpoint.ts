// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Lemon8 App: Get banners of discover page",
        summary: "Get banners of discover page",
        description:
            "### Purpose:\n- Get banners of discover page\n### Return:\n- Banners list",
        docsUrl:
            "https://api.tikhub.io/#/Lemon8-App-API/fetch_discover_banners_api_v1_lemon8_app_fetch_discover_banners_get",
        categories: ["lemon8"],
    },
    request: {
        method: "GET",
        path: "/api/v1/lemon8/app/fetch_discover_banners",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
