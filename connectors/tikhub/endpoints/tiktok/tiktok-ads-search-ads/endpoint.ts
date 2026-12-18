// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Search ads",
        summary: "Search ads",
        description:
            '### Purpose:\n- Search ads in TikTok\'s Creative Center with multi-dimensional filtering and sorting\n- Discover effective ad cases related to specific industries, keywords, or objectives\n- Provide reference and inspiration for ad planning and creative production\n\n### Parameters:\n- keyword: Search keyword, optional, returns all ads if empty\n- objective: Optional ad objective; omit it to include all objectives\n- like: Optional performance percentile; omit it to include all percentiles\n- period: Time period in days, e.g., 7, 30, 120, 180 days\n- industry: Industry ID list, multiple IDs separated by commas. Full industry ID list: https://github.com/TikHub/TikTok-Ads-Industry-Code\n- page: Page number, default 1\n- limit: Items per page, default 20, max 50\n- order_by: Sort method, "for_you"=Recommended, "likes"=Sort by likes\n- country_code: Country code, e.g., US, UK, JP\n- ad_format: Optional ad format; 1=Spark Ads, 2=Non-Spark Ads\n- ad_language: Optional ad language code, e.g., en, zh-Hant\n- duration: Optional video duration filter value\n- pattern_label: Optional creative pattern label\n- cookie: Custom Cookie string, optional parameter, can be used to fetch more data\n\n### Note:\n- If you\'ve applied one or more filters and there\'s no result returned, try adjusting or removing some of them. The TikTok Creator dataset only includes a selection of popular records and may not contain the complete set of data.\n\n### Common Industry ID Examples:\n- Games: 27000000000\n- E-commerce: 1900000000...',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/search_ads_api_v1_tiktok_ads_search_ads_post",
        categories: ["tiktok"],
    },
    request: { method: "POST", path: "/api/v1/tiktok/ads/search_ads" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
