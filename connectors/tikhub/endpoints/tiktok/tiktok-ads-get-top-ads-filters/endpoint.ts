// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Get Top Ads filters",
        summary: "Get Top Ads filters",
        description:
            "Get the countries, industries, objectives, languages, periods, and creative\nlabels supported by Top Ads search.",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/get_top_ads_filters_api_v1_tiktok_ads_get_top_ads_filters_post",
        categories: ["tiktok"],
    },
    request: { method: "POST", path: "/api/v1/tiktok/ads/get_top_ads_filters" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
