// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Bilibili Huahuo: Get commerce creators by industry",
        summary: "Get commerce creators by industry",
        description:
            "### Purpose:\n- Find creators with strong commerce performance in a selected product industry.\n\n### Parameters:\n- `x_huo_industry_id`: Required product-ranking industry ID from\n  `x_huo_industry_drop?scene=2`.\n- `page`: One-based page number.\n\n### Returns:\n- Industry commerce creator ranks, profiles, performance metrics, and pagination information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/popular_goods_industry_up_list_api_v1_bilibili_huahuo_popular_goods_industry_up_list_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/popular_goods_industry_up_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
