// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok Shop Web: Get seller products list V2 (Mobile, US only)",
        summary: "Get seller products list V2 (Mobile, US only)",
        description:
            '### Purpose:\n- Get products from a US seller.\n### Parameters:\n- seller_id: US seller ID, required.\n- searchParams: Pagination cursor; leave empty for the first request.\n- region: Only US is supported; default US.\n### Response and usage:\n- Product entries are in data.data.component_data.products. Each entry\'s product object contains product_id, title and other product fields.\n- Pagination status is in component_data.has_more. When true, pass component_data.next_search_param unchanged as searchParams for the next page.\n- Deduplicate by product.product_id and stop when no new products are returned. Use fetch_seller_products_list for other regions.\n### Response Structure:\n- This example shows the main fields and omits common response fields and some optional fields. Use the fields present in the actual response.\n```json\n{\n  "code": 200,\n  "data": {\n    "code": 0,\n    "message": "success",\n    "data": {\n      "component_type": "feed_list",\n      "component_name": "shop_products",\n      "component_data": {\n        "products": [\n          {\n            "product": {\n              "product_id": "1731128793906516409",\n              "title": "Example product",\n              "image": {},\n              "product_price_info": {},\n              "rate_info": {},\n              "sold_info": {},\n              "seller_info": {},\n              "seo_url": {}\n            }\n          }\n        ],\n        "has_more": true,\n        "total_product_count": 100,\n        "next_search_param": "next-page-...',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Shop-Web-API/fetch_seller_products_list_v2_api_v1_tiktok_shop_web_fetch_seller_products_list_v2_get",
        categories: ["tiktok-shop"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/shop/web/fetch_seller_products_list_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
