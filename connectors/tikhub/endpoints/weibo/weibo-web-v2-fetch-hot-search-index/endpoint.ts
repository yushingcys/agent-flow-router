// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Weibo Web V2: Get Weibo hot search index (10 items)",
        summary: "Get Weibo hot search index (10 items)",
        description:
            "### Purpose:\n- Quickly get top 10 Weibo hot search items.\n### Parameters:\n- No additional parameters required\n### Return:\n- Hot search term list, including keyword, popularity value, rank\n### Note:\n- Only returns top 10 hot search items\n- Hot search updates frequently, recommend caching for 2-5 minutes\n- For complete hot search, use fetch_hot_search_summary",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_hot_search_index_api_v1_weibo_web_v2_fetch_hot_search_index_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_hot_search_index",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
