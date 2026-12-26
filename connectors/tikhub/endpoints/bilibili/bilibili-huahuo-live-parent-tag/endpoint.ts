// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get live creator persona tags",
        summary: "Get live creator persona tags",
        description:
            "### Purpose:\n- Retrieve persona labels describing live creators' style and content positioning.\n\n### Parameters:\n- None.\n\n### Returns:\n- Live creator persona tag IDs, names, and display information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/live_parent_tag_api_v1_bilibili_huahuo_live_parent_tag_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/live_parent_tag" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
