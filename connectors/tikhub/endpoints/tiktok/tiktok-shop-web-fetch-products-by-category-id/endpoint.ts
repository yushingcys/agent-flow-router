// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Shop Web: Get products by category ID",
        summary: "Get products by category ID",
        description:
            '### Purpose:\n- Get products for a category in the selected region.\n### Parameters:\n- category_id: Category ID, required; obtain it from fetch_products_category_list for the same region.\n- offset: Pagination offset, default 0.\n- region: Product or seller region, US/SG/MY/PH/TH/VN/ID/JP/MX; GB and BR are unavailable.\n### Response and usage:\n- Products are in data.data.productList and pagination status is in data.data.hasMore, rather than products or has_more.\n- A batch may contain fewer than 20 products. Stop paging when hasMore is false or no new products are returned, and deduplicate by product_id.\n- image, product_price_info, rate_info, sold_info, seller_info and seo_url are objects.\n### Response Structure:\n- This example shows the main fields and omits common response fields and some optional fields. Use the fields present in the actual response.\n```json\n{\n  "code": 200,\n  "data": {\n    "code": 0,\n    "message": "success",\n    "data": {\n      "productList": [\n        {\n          "product_id": "1731128793906516409",\n          "title": "Example product",\n          "image": {},\n          "product_price_info": {},\n          "rate_info": {},\n          "sold_info": {},\n          "seller_info": {},\n          "seo_url": {}\n        }\n      ],\n      "hasMore": true\n    }\n  }\n}\n```',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Shop-Web-API/fetch_products_by_category_id_api_v1_tiktok_shop_web_fetch_products_by_category_id_get",
        categories: ["tiktok-shop"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/shop/web/fetch_products_by_category_id",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
