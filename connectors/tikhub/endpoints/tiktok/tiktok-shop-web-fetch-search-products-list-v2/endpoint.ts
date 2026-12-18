// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok Shop Web: Search products list V2 (Mobile, US only)",
        summary: "Search products list V2 (Mobile, US only)",
        description:
            '### Purpose:\n- Search US products by keyword.\n### Parameters:\n- search_word: Search keyword, required.\n- offset: Pagination offset; use 0 on the first request.\n- page_token: Pagination token; leave empty on the first request.\n- region: Only US is supported; default US.\n### Response and usage:\n- Products are in data.data.component_data.products; pagination status is in component_data.has_more.\n- For the next page, use component_data.offset and component_data.load_more_params.page_token, keeping the keyword and region unchanged.\n- V1 and V2 have different product and cursor paths. Use fetch_search_products_list for other regions.\n### Response Structure:\n- This example shows the main fields and omits common response fields and some optional fields. Use the fields present in the actual response.\n```json\n{\n  "code": 200,\n  "data": {\n    "code": 0,\n    "message": "success",\n    "data": {\n      "component_type": "feed_list",\n      "component_name": "feed_list_search_word",\n      "component_data": {\n        "products": [\n          {\n            "product_id": "1731128793906516409",\n            "title": "Example product",\n            "image": {},\n            "product_price_info": {},\n            "rate_info": {},\n            "sold_info": {},\n            "seller_info": {},\n            "seo_url": {}\n          }\n        ],\n        "has_more": true,\n        "offset": 30,\n        "load_more_params": {\n          "page_token": "next-page-token"\n        }\n      }\n    }\n  }\n}\n```',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Shop-Web-API/fetch_search_products_list_v2_api_v1_tiktok_shop_web_fetch_search_products_list_v2_get",
        categories: ["tiktok-shop"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/shop/web/fetch_search_products_list_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
