// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Shop Web: Get product detail V1",
        summary: "Get product detail V1",
        description:
            '### Purpose:\n- Get product details and related component data; field availability varies by product and region.\n### Parameters:\n- product_id: Product ID, required.\n- seller_id: Seller ID, optional; may be empty.\n- region: Product or seller region, US/SG/MY/PH/TH/VN/ID/JP/MX; GB and BR are unavailable.\n### Response and usage:\n- Page data is in data.data and may include components_map and global_data.\n- Product information may appear in global_data.product_info.product_info or a product-info component; inspect the fields present in the response.\n- Use fetch_product_detail_v3 for more complete product details.\n- A request timeout of 30 seconds is recommended.\n### Response Structure:\n- This example shows the main fields and omits common response fields and some optional fields. Use the fields present in the actual response.\n```json\n{\n  "code": 200,\n  "data": {\n    "code": 0,\n    "message": "success",\n    "data": {\n      "global_fe_config": {},\n      "components_map": [],\n      "global_data": {\n        "product_info": {\n          "error_code": 0,\n          "product_info": {\n            "product_id": "1731128793906516409",\n            "seller_id": "7495150558072178725"\n          }\n        }\n      }\n    }\n  }\n}\n```',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Shop-Web-API/fetch_product_detail_api_v1_tiktok_shop_web_fetch_product_detail_get",
        categories: ["tiktok-shop"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/shop/web/fetch_product_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
