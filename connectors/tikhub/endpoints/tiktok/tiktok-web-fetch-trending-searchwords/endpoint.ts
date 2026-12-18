// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Get daily trending search words",
        summary: "Get daily trending search words",
        description:
            "### Purpose:\n- Get daily trending search words\n### Return:\n- Trending search words",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_trending_searchwords_api_v1_tiktok_web_fetch_trending_searchwords_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/web/fetch_trending_searchwords",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
