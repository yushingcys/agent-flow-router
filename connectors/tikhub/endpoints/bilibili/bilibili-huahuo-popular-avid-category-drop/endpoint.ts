// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get video ranking industries",
        summary: "Get video ranking industries",
        description:
            "### Purpose:\n- Get industry names supported by the Huahuo video ranking endpoint.\n\n### Parameters:\n- None.\n\n### Returns:\n- Available video-ranking industry names and display information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/popular_avid_category_drop_api_v1_bilibili_huahuo_popular_avid_category_drop_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/popular_avid_category_drop",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
