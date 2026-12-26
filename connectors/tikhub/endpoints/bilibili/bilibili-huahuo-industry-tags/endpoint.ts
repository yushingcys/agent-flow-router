// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get industry tags",
        summary: "Get industry tags",
        description:
            "### Purpose:\n- Retrieve industry tags used in advertiser and content collaboration scenarios.\n\n### Parameters:\n- None.\n\n### Returns:\n- Industry tag IDs, names, and category information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/industry_tags_api_v1_bilibili_huahuo_industry_tags_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/huahuo/industry_tags" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
