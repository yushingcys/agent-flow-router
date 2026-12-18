// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Creator: Get industry category config",
        summary: "Get industry category config",
        description:
            '### Purpose:\n- Get industry category configuration from Douyin Creator platform\n- Returns all available industry classification hierarchy\n- **Recommend calling this API first before using mission task list API to get complete industry classification info**\n\n### Important Notes:\n- This API is optimized with Redis caching, data will be cached for 30 days after first call\n- Cache key: `douyin_creator:industry_categories`\n- Data structure contains complete mapping relationship between primary and secondary industries\n\n### Data Structure:\n```json\n{\n    "status_code": 0,\n    "status_msg": "success",\n    "data": {\n        "industry_categories": [\n            {"key": "-1", "label": "All"},\n            {"key": 1901, "label": "3C & Electronics"},\n            {"key": 1913, "label": "Gaming"},\n            ...\n        ],\n        "industry_subcategories": {\n            1913: [\n                {"key": "-1", "label": "All"},\n                {"key": 191301, "label": "Casual Games"},\n                {"key": 191302, "label": "Board Games"},\n                ...\n            ],\n            ...\n        }\n    }\n}\n```\n\n### Usage in Mission Task Filtering:\n1. **Get all industry tasks**: `industry_lv1=-1` (industry_lv2 not needed)\n2. **Get specific primary industry**: `industry_lv1=1913` (Gaming industry)\n3. **Get specific secondary industry**: `industry_lv1=1913&industry_lv2=191301` (Gaming-Casual Games)\n\n### Performance Optimization:\n- First call reads from local JSON file and caches to Redis\n- Su...',
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Creator-API/fetch_industry_category_config_api_v1_douyin_creator_fetch_industry_category_config_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/creator/fetch_industry_category_config",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
