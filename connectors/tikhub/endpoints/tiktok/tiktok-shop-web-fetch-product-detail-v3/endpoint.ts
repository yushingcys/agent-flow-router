// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok Shop Web: Get product detail V3 (Full Data)",
        summary: "Get product detail V3 (Full Data)",
        description:
            '### Purpose:\n- Get product details, pricing, seller and related information for the selected region.\n### Parameters:\n- product_id: Product ID, required.\n- region: Product or seller region, US/SG/MY/PH/TH/VN/ID/JP/MX; GB and BR are unavailable.\n### Response and usage:\n- product_id must belong to the selected region.\n- Product page data is in data.product_data, rather than a top-level data.productInfo.\n- When page_config is present, find component_name=product_info in components_map and read component_data.product_info.\n- When initialData is present, product information is in initialData.productInfo. Do not assume both structures are present in every response.\n- Read pricing, images, seller and other fields from the returned product-information object. A request timeout of 30 seconds is recommended.\n### Response Structure:\n- This example shows the main fields and omits common response fields and some optional fields. Use the fields present in the actual response.\n```json\n{\n  "code": 200,\n  "data": {\n    "product_data": {\n      "page_config": {\n        "components_map": [\n          {\n            "component_name": "product_info",\n            "component_data": {\n              "error_code": 0,\n              "product_info": {\n                "product_id": "1731128793906516409",\n                "seller_id": "7495150558072178725",\n                "title": "Example product"\n              }\n            }\n          }\n        ],\n        "global_data": {}\n      }\n    }\n  }\n}\n```',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Shop-Web-API/fetch_product_detail_v3_api_v1_tiktok_shop_web_fetch_product_detail_v3_get",
        categories: ["tiktok-shop"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/shop/web/fetch_product_detail_v3",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
