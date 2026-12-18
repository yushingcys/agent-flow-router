// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Shop Web: Search products list V1",
        summary: "Search products list V1",
        description:
            '### Purpose:\n- Search products by keyword in the selected region.\n### Parameters:\n- search_word: Search keyword, required.\n- offset: Pagination offset; use 0 on the first request.\n- page_token: Pagination token; leave empty on the first request.\n- region: Product or seller region, US/SG/MY/PH/TH/VN/ID/JP/MX; GB and BR are unavailable.\n### Response and usage:\n- Products are in data.data.products; pagination status is in data.data.has_more.\n- For the next page, use offset and page_token from data.data.load_more_params while keeping search_word and region unchanged.\n- Pass the cursor unchanged. Page size may vary; do not calculate offset from the item count.\n- image and seo_url are objects; other product fields depend on the actual response.\n### Response Structure:\n- This example shows the main fields and omits common response fields and some optional fields. Use the fields present in the actual response.\n```json\n{\n  "code": 200,\n  "data": {\n    "code": 0,\n    "message": "success",\n    "data": {\n      "products": [\n        {\n          "product_id": "1731128793906516409",\n          "title": "Example product",\n          "image": {},\n          "product_price_info": {},\n          "rate_info": {},\n          "sold_info": {},\n          "seller_info": {},\n          "seo_url": {}\n        }\n      ],\n      "has_more": true,\n      "load_more_params": {\n        "offset": 30,\n        "page_token": "next-page-token"\n      }\n    }\n  }\n}\n```',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Shop-Web-API/fetch_search_products_list_api_v1_tiktok_shop_web_fetch_search_products_list_get",
        categories: ["tiktok-shop"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/shop/web/fetch_search_products_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
