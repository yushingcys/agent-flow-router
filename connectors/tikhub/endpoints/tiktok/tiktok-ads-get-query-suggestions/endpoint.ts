// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Ads: Get query suggestions",
        summary: "Get query suggestions",
        description:
            '### Purpose:\n- Get popular query suggestions for ad search\n- Understand current popular ad search keywords and trends\n- Help discover new creative directions and hot topics\n\n### Parameters:\n- query: Leave empty for popular suggestions in scenario 1; provide a keyword for related suggestions in scenario 2\n- count: Number of suggestions to return, default 50\n- scenario: Scenario type: 1 for popular suggestions, 2 for related suggestions\n- country_code: Optional country code\n- cookie: Custom Cookie string, optional parameter, can be used to fetch more data\n\n### Note:\n- If you\'ve applied one or more filters and there\'s no result returned, try adjusting or removing some of them. The TikTok Creator dataset only includes a selection of popular records and may not contain the complete set of data.\n\n### Return Description:\n- `query`: Query suggestions list (string array)\n\n### Example Response:\n```json\n{\n  "code": 200,\n  "router": "/api/v1/tiktok/ads/get_query_suggestions",\n  "params": {\n    "count": "50",\n    "scenario": "1"\n  },\n  "data": {\n    "code": 0,\n    "msg": "OK",\n    "data": {\n      "query": [\n        "shop now",\n        "50% off"\n      ]\n    }\n  }\n}\n```',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Ads-API/get_query_suggestions_api_v1_tiktok_ads_get_query_suggestions_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/ads/get_query_suggestions",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
