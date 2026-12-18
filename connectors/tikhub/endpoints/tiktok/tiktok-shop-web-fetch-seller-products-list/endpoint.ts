// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Shop Web: Get seller products list V1",
        summary: "Get seller products list V1",
        description:
            '### Purpose:\n- Get products from the selected seller.\n### Parameters:\n- seller_id: Seller ID, required; must match region.\n- search_params: Pagination cursor; leave empty for the first request.\n- region: Product or seller region, US/SG/MY/PH/TH/VN/ID/JP/MX; GB and BR are unavailable.\n### Response and usage:\n- Products are in data.data.products; data.data.has_more indicates whether to continue paging.\n- Pass data.data.load_more_params.search_params unchanged as search_params for the next page; do not construct the cursor yourself.\n- image and seo_url are objects. Pricing, rating, sales and seller fields are in product_price_info, rate_info, sold_info and seller_info.\n- The actual number of products per page may vary.\n### Response Structure:\n- This example shows the main fields and omits common response fields and some optional fields. Use the fields present in the actual response.\n```json\n{\n  "code": 200,\n  "data": {\n    "code": 0,\n    "message": "success",\n    "data": {\n      "products": [\n        {\n          "product_id": "1731128793906516409",\n          "title": "Example product",\n          "image": {},\n          "product_price_info": {},\n          "rate_info": {},\n          "sold_info": {},\n          "seller_info": {},\n          "seo_url": {}\n        }\n      ],\n      "has_more": true,\n      "load_more_params": {\n        "search_params": "next-page-cursor"\n      }\n    }\n  }\n}\n```',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Shop-Web-API/fetch_seller_products_list_api_v1_tiktok_shop_web_fetch_seller_products_list_get",
        categories: ["tiktok-shop"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/shop/web/fetch_seller_products_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
