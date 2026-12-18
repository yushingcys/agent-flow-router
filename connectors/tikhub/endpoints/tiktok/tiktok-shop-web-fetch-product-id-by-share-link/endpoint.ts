// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Shop Web: Get Product ID by Share Link",
        summary: "Get Product ID by Share Link",
        description:
            '### Purpose:\n- Get the product ID and corresponding link from a TikTok Shop share link.\n### Parameters:\n- share_link: Share link, required.\n- region: Product or seller region, US/SG/MY/PH/TH/VN/ID/JP/MX; GB and BR are unavailable.\n### Response and usage:\n- data.product_id is a string; data.product_link is the corresponding link.\n- If resolved=false is returned, check the share link.\n### Response Structure:\n- This example shows the main fields and omits common response fields and some optional fields. Use the fields present in the actual response.\n```json\n{\n  "code": 200,\n  "data": {\n    "product_id": "1731128793906516409",\n    "product_link": "https://shop.tiktok.com/view/product/1731128793906516409"\n  }\n}\n```',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Shop-Web-API/fetch_product_id_by_share_link_api_v1_tiktok_shop_web_fetch_product_id_by_share_link_get",
        categories: ["tiktok-shop"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/shop/web/fetch_product_id_by_share_link",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
