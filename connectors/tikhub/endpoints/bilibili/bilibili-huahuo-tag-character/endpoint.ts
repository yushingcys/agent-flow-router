// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get persona tags",
        summary: "Get persona tags",
        description:
            "### Purpose:\n- Retrieve persona tags describing a creator's image and account positioning.\n\n### Parameters:\n- None.\n\n### Returns:\n- Persona tag IDs, names, and display information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/tag_character_api_v1_bilibili_huahuo_tag_character_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/tag_character" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
