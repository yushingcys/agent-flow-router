// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Bilibili Huahuo: Get creators ranked for a product",
        summary: "Get creators ranked for a product",
        description:
            "### Purpose:\n- Find creators with strong commerce performance for a specific product.\n\n### Parameters:\n- `goods_id`: Required product ID from `popular_goods_list`.\n- `page`: One-based page number.\n\n### Returns:\n- Creator ranks, profiles, product-specific commerce metrics, and pagination information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/popular_goods_up_list_api_v1_bilibili_huahuo_popular_goods_up_list_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/popular_goods_up_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
