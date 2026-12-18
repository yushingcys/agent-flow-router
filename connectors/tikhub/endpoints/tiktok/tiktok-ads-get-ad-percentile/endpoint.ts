// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Get ad percentile data",
        summary: "Get ad percentile data",
        description:
            '### Purpose:\n- Get ad percentile ranking data within the industry\n- Understand ad performance levels relative to peers across various metrics\n- Help evaluate ad effectiveness and develop optimization strategies\n\n### Parameters:\n- material_id: Ad material ID, required parameter\n- metric: Analysis metric, options:\n  - ctr_percentile: CTR percentile (default)\n  - time_attr_conversion_rate_percentile: Time-attributed conversion rate percentile\n  - click_cnt_percentile: Click count percentile\n  - time_attr_convert_cnt_percentile: Time-attributed conversion count percentile\n  - show_cnt_percentile: Impression count percentile\n- period_type: Time period in days, default 180\n- cookie: Custom Cookie string, optional parameter, can be used to fetch more data\n\n### Return Description:\n- `percentile_data`: Percentile data\n  - `ctr_percentile`: Click-through rate percentile (0-100)\n  - `cvr_percentile`: Conversion rate percentile\n  - `engagement_percentile`: Engagement rate percentile\n  - `view_percentile`: View count percentile\n  - `industry_average`: Industry average comparison\n\n### Example Response:\n```json\n{\n  "code": 200,\n  "router": "/api/v1/tiktok/ads/get_ad_percentile",\n  "params": {\n    "material_id": "7213258221116751874"\n  },\n  "data": {\n    "percentile_data": {\n      "ctr_percentile": 85,\n      "cvr_percentile": 72,\n      "engagement_percentile": 90,\n      "view_percentile": 88,\n      "industry_average": {\n        "ctr": 2.5,\n        "cvr": 1.2,\n        "engagement": 5.8\n   ...',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/get_ad_percentile_api_v1_tiktok_ads_get_ad_percentile_post",
        categories: ["tiktok"],
    },
    request: { method: "POST", path: "/api/v1/tiktok/ads/get_ad_percentile" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
