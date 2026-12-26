// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get creator ranking categories",
        summary: "Get creator ranking categories",
        description:
            "### Purpose:\n- Get content categories accepted by `popular_up_list` as `tid_name` values.\n\n### Parameters:\n- None.\n\n### Returns:\n- Available ranking category names and display information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/popular_up_tid_drop_api_v1_bilibili_huahuo_popular_up_tid_drop_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/popular_up_tid_drop",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
