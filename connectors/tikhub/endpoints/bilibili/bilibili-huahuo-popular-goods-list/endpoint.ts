// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get X-Huo product rankings",
        summary: "Get X-Huo product rankings",
        description:
            "### Purpose:\n- Retrieve X-Huo product rankings for an industry and analyze popular\n  products and their content-commerce performance.\n\n### Parameters:\n- `x_huo_industry_id`: Required product-ranking industry ID from\n  `x_huo_industry_drop?scene=2`.\n- `page`: One-based page number.\n- `rank_type`, `data_cycle`: Optional ranking mode and data period.\n- `min_goods_price`, `max_goods_price`: Optional product price range.\n\n### Returns:\n- Product ranks, product details, pricing, industry, commerce-performance\n  metrics, and pagination information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/popular_goods_list_api_v1_bilibili_huahuo_popular_goods_list_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/popular_goods_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
