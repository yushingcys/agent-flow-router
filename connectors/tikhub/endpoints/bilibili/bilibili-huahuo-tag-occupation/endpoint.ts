// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get occupation tags",
        summary: "Get occupation tags",
        description:
            "### Purpose:\n- Retrieve occupation tags used for creator profiling and filtering.\n\n### Parameters:\n- None.\n\n### Returns:\n- Occupation tag IDs, names, and display information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/tag_occupation_api_v1_bilibili_huahuo_tag_occupation_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/tag_occupation" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
