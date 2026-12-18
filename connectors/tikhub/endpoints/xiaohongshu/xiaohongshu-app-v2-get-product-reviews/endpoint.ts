// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu App V2: Get product reviews",
        summary: "Get product reviews",
        description:
            '### Purpose:\n- Get product user reviews list, supports pagination, sorting, and filtering reviews with images\n### ⚠️ Billing Notice:\n- If a wrong or non-existent product SKU ID is passed, the endpoint still responds normally, but the `data` field will contain an upstream "service error" message. Such requests **will still be billed as normal**. Please make sure the parameters are valid before calling.\n### Parameters:\n- sku_id: Product SKU ID (required), e.g. "669ddd44e05f3700011067ed"\n- page: Page number, start from 0\n- sort_strategy_type: Sort strategy\n    - 0: General sort (default)\n    - 1: Latest sort\n- share_pics_only: Show reviews with images only, 0=no, 1=yes\n- from_page: From page, default "score_page"\n### Return:\n- Product reviews list data\n### Pagination Guide:\n- page starts from 0 and increments',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-App-V2-API/get_product_reviews_api_v1_xiaohongshu_app_v2_get_product_reviews_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/app_v2/get_product_reviews",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
