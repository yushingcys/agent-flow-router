// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Shop Web: Get hot selling products list",
        summary: "Get hot selling products list",
        description:
            '### Purpose:\n- Get hot selling products for the selected region.\n### Parameters:\n- region: ID/JP/MX/MY/PH/SG/TH/VN; default MY. US, GB and BR are unavailable.\n- count: Maximum products to return, 1 to 100; default 20. Fewer products may be returned.\n- exclude_product_ids: Previously retrieved product IDs separated by commas; leave empty on the first request.\n### Response and usage:\n- Products are in data.data.productList; continue paging when data.data.hasMore is true.\n- Include all previously retrieved product_id values in exclude_product_ids for the next batch.\n- Ordering may change. Deduplicate by product_id; this endpoint does not provide sales-ranking fields.\n### Response Structure:\n- This example shows the main fields and omits common response fields and some optional fields. Use the fields present in the actual response.\n```json\n{\n  "code": 200,\n  "data": {\n    "code": 0,\n    "message": "success",\n    "data": {\n      "productList": [\n        {\n          "product_id": "1731128793906516409",\n          "title": "Example product"\n        }\n      ],\n      "hasMore": true\n    }\n  }\n}\n```',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Shop-Web-API/fetch_hot_selling_products_list_api_v1_tiktok_shop_web_fetch_hot_selling_products_list_get",
        categories: ["tiktok-shop"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/shop/web/fetch_hot_selling_products_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
