// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Lemon8 App: Get hot search keywords",
        summary: "Get hot search keywords",
        description:
            "### Purpose:\n- Get hot search keywords\n### Return:\n- Hot search keywords list",
        docsUrl:
            "https://api.tikhub.io/#/Lemon8-App-API/fetch_hot_search_keywords_api_v1_lemon8_app_fetch_hot_search_keywords_get",
        categories: ["lemon8"],
    },
    request: {
        method: "GET",
        path: "/api/v1/lemon8/app/fetch_hot_search_keywords",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
