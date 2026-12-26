// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get live-commerce categories",
        summary: "Get live-commerce categories",
        description:
            "### Purpose:\n- Retrieve primary live-commerce product categories for filtering creators\n  with relevant category experience.\n\n### Parameters:\n- None.\n\n### Returns:\n- Live-commerce category IDs, names, and display order.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/live_good_category_api_v1_bilibili_huahuo_live_good_category_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/live_good_category",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
