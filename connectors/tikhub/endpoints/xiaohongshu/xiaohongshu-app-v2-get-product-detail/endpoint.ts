// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu App V2: Get product detail",
        summary: "Get product detail",
        description:
            '### Purpose:\n- Get product detail by SKU ID, including price, specifications, stock, description, etc.\n### ⚠️ Billing Notice:\n- If a wrong or non-existent product SKU ID is passed, the endpoint still responds normally, but the `data` field will contain an upstream "service error" message. Such requests **will still be billed as normal**. Please make sure the parameters are valid before calling.\n### Parameters:\n- sku_id: Product SKU ID (required), e.g. "669ddd44e05f3700011067ed"\n- source: Source, default "mall_search"\n- pre_page: Previous page, default "mall_search"\n### Return:\n- Product detail data, including price, specifications, stock, description, etc.',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-App-V2-API/get_product_detail_api_v1_xiaohongshu_app_v2_get_product_detail_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/app_v2/get_product_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
