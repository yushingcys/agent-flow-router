// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub PiPiXia App: Get hot search words",
        summary: "Get hot search words",
        description:
            "### Purpose:\n- Get hot search words data.\n### Return:\n- Hot search words data",
        docsUrl:
            "https://api.tikhub.io/#/PiPiXia-App-API/fetch_hot_search_words_api_v1_pipixia_app_fetch_hot_search_words_get",
        categories: ["pipixia"],
    },
    request: {
        method: "GET",
        path: "/api/v1/pipixia/app/fetch_hot_search_words",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
