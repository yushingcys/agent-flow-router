// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get Huahuo video rankings",
        summary: "Get Huahuo video rankings",
        description:
            "### Purpose:\n- Retrieve Huahuo video rankings for a selected industry or all industries.\n\n### Parameters:\n- `category`: Industry name from `popular_avid_category_drop`; an empty\n  string means all industries.\n- `page`: One-based page number.\n\n### Returns:\n- Video ranks, identifiers, titles, covers, creator profiles, playback and\n  engagement metrics, and pagination information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/popular_avid_list_api_v1_bilibili_huahuo_popular_avid_list_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/popular_avid_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
