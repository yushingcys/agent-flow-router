// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu App V2: Get product recommendations",
        summary: "Get product recommendations",
        description:
            '### Purpose:\n- Get recommended products list by SKU ID, using cursor pagination\n### ⚠️ Billing Notice:\n- If a wrong or non-existent product SKU ID is passed, the endpoint still responds normally, but the `data` field will contain an upstream "service error" message. Such requests **will still be billed as normal**. Please make sure the parameters are valid before calling.\n### Parameters:\n- sku_id: Product SKU ID (required), e.g. "669ddd44e05f3700011067ed"\n- cursor_score: Pagination cursor, leave empty for first request, pass cursor_score value from previous response for next page\n- region: Region, default "US"\n### Return:\n- Recommended products list data\n### Pagination Guide:\n- First request: leave cursor_score empty\n- Next page: pass cursor_score value from previous response',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-App-V2-API/get_product_recommendations_api_v1_xiaohongshu_app_v2_get_product_recommendations_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/app_v2/get_product_recommendations",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
