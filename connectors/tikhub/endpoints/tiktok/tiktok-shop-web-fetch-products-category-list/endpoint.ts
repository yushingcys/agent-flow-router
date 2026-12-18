// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Shop Web: Get product category list",
        summary: "Get product category list",
        description:
            '### Purpose:\n- Get the product category tree for the selected region.\n### Parameters:\n- region: Product or seller region, US/SG/MY/PH/TH/VN/ID/JP/MX; GB and BR are unavailable.\n### Response and usage:\n- Response data is an array of category nodes, rather than an unwrapped top-level array.\n- Each node contains self (category information) and children (child categories); leaves have an empty children array.\n- self.category_id is a string; category count and depth vary by region.\n### Response Structure:\n- This example shows the main fields and omits common response fields and some optional fields. Use the fields present in the actual response.\n```json\n{\n  "code": 200,\n  "data": [\n    {\n      "self": {\n        "category_id": "600000",\n        "category_name": "Example category",\n        "is_leaf": false\n      },\n      "children": [\n        {\n          "self": {\n            "category_id": "600001",\n            "category_name": "Example subcategory",\n            "is_leaf": true\n          },\n          "children": []\n        }\n      ]\n    }\n  ]\n}\n```',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Shop-Web-API/fetch_products_category_list_api_v1_tiktok_shop_web_fetch_products_category_list_get",
        categories: ["tiktok-shop"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/shop/web/fetch_products_category_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
