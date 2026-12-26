// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get commerce category options",
        summary: "Get commerce category options",
        description:
            "### Purpose:\n- Retrieve product categories supported by content-commerce filters.\n\n### Parameters:\n- None.\n\n### Returns:\n- Product category IDs, names, and hierarchy. Put selected first- and second-\n  level IDs in `search_upper.goods_category_first_ids` and\n  `goods_category_second_ids`.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/effect_goods_drop_api_v1_bilibili_huahuo_effect_goods_drop_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/effect_goods_drop",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
