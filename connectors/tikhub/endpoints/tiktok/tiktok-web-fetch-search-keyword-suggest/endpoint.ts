// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Search keyword suggest",
        summary: "Search keyword suggest",
        description:
            "### Purpose:\n- Search keyword suggest\n### Parameters:\n- keyword: Search keyword\n### Return:\n- Keyword suggest list",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_search_keyword_suggest_api_v1_tiktok_web_fetch_search_keyword_suggest_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/web/fetch_search_keyword_suggest",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
