// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get commercial tags",
        summary: "Get commercial tags",
        description:
            "### Purpose:\n- Retrieve tags describing creators' commercial collaboration characteristics and capabilities.\n\n### Parameters:\n- None.\n\n### Returns:\n- Commercial tag IDs, names, and display information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/tag_commercial_api_v1_bilibili_huahuo_tag_commercial_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/tag_commercial" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
