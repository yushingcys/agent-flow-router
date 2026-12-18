// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: AI Smart Search",
        summary: "AI Smart Search",
        description:
            "### Purpose:\n- Use Weibo AI Smart Search to search, return AI-enhanced search results.\n### Parameters:\n- query: Search keyword (required)\n- page: Page number, starts from 1 (default 1)\n### Return:\n- AI smart search results, including AI-enhanced search content\n### Note:\n- This is AI-enhanced search, results are processed by AI",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_ai_smart_search_api_v1_weibo_app_fetch_ai_smart_search_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/app/fetch_ai_smart_search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
