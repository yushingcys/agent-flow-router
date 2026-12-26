// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get content-style tags",
        summary: "Get content-style tags",
        description:
            "### Purpose:\n- Retrieve tags describing creators' content presentation and visual style.\n\n### Parameters:\n- None.\n\n### Returns:\n- Content-style tag IDs, names, and display information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/label_char_style_api_v1_bilibili_huahuo_label_char_style_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/label_char_style",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
