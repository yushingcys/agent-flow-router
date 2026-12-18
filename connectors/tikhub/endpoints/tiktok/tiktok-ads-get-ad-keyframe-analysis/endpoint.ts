// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Get ad keyframe analysis",
        summary: "Get ad keyframe analysis",
        description:
            '### Purpose:\n- Get keyframe analysis of ad videos to understand audience retention at different time points\n- Analyze which time points attract viewers most and where viewers drop off\n- Help optimize ad video structure to improve completion rates\n\n### Parameters:\n- material_id: Ad material ID, required parameter\n- metric: Analysis metric, options:\n  - retain_ctr: Retention CTR (default)\n  - retain_cvr: Retention CVR\n  - click_cnt: Click count\n  - convert_cnt: Conversion count\n  - play_retain_cnt: Play retention count\n- cookie: Custom Cookie string, optional parameter, can be used to fetch more data\n\n### Return Description:\n- `keyframe_data`: Keyframe data\n  - `time_points`: List of time points (seconds)\n  - `retention_rates`: Retention rates at corresponding time points (percentage)\n  - `drop_points`: Time points with high drop-off rates\n  - `highlight_points`: Time points with high viewer interest\n\n### Example Response:\n```json\n{\n  "code": 200,\n  "router": "/api/v1/tiktok/ads/get_ad_keyframe_analysis",\n  "params": {\n    "material_id": "7213258221116751874"\n  },\n  "data": {\n    "keyframe_data": {\n      "time_points": [0, 1, 2, 3, 4, 5],\n      "retention_rates": [100, 95, 88, 82, 78, 75],\n      "drop_points": [2, 4],\n      "highlight_points": [1, 5]\n    }\n  }\n}\n```',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/get_ad_keyframe_analysis_api_v1_tiktok_ads_get_ad_keyframe_analysis_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/ads/get_ad_keyframe_analysis",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
