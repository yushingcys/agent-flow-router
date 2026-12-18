// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Get ad interactive analysis",
        summary: "Get ad interactive analysis",
        description:
            '### Purpose:\n- Get ad interactive time analysis to understand audience retention and engagement at different video time points\n- Analyze ad video attractiveness curve to find optimal duration and key interaction points\n- Optimize ad content structure to improve overall effectiveness\n\n### Parameters:\n- material_id: Ad material ID, required parameter\n- metric_type: Analysis type\n    - ctr: Click-through rate analysis\n    - cvr: Conversion rate analysis\n    - clicks: Click count analysis\n    - conversion: Conversion count analysis\n    - remain: Retention rate analysis (default)\n- period_type: Time range, default 180 days\n- cookie: Custom Cookie string, optional parameter, can be used to fetch more data\n\n### Return Description:\n- `interactive_data`: Interactive analysis data\n  - `time_series`: Time series data\n    - `time`: Video playback time point (seconds)\n    - `value`: Corresponding metric value (e.g., retention rate)\n  - `average_watch_time`: Average watch time\n  - `completion_rate`: Completion rate\n  - `peak_interaction_time`: Peak interaction time point\n\n### Example Response:\n```json\n{\n  "code": 200,\n  "router": "/api/v1/tiktok/ads/get_ad_interactive_analysis",\n  "params": {\n    "material_id": "7213258221116751874",\n    "metric_type": "remain",\n    "period_type": 180\n  },\n  "data": {\n    "interactive_data": {\n      "time_series": [\n        {"time": 0, "value": 100},\n        {"time": 1, "value": 95},\n        {"time": 2, "value": 88}\n      ],\n      "average_watch_time": ...',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/get_ad_interactive_analysis_api_v1_tiktok_ads_get_ad_interactive_analysis_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/ads/get_ad_interactive_analysis",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
