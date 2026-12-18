// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get hot search categories",
        summary: "Get hot search categories",
        description:
            "### Purpose:\n- Get all available hot search category list from Weibo.\n### Parameters:\n- None\n### Return:\n- Hot search category list data, including category names and identifiers\n### Note:\n- Returned categories can be used for category parameter in fetch_hot_search endpoint",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_hot_search_categories_api_v1_weibo_app_fetch_hot_search_categories_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/app/fetch_hot_search_categories",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
