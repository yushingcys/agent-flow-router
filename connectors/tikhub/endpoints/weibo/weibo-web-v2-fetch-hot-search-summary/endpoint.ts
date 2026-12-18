// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Weibo Web V2: Get Weibo complete hot search ranking (50 items)",
        summary: "Get Weibo complete hot search ranking (50 items)",
        description:
            "### Purpose:\n- Get complete Weibo hot search ranking (50 items).\n### Parameters:\n- No additional parameters required\n### Return:\n- Complete hot search list, including rank, keyword, tag (Hot/Boiling/Official/New), heat value\n### Note:\n- Difference from fetch_hot_search_index: this API returns 50 items, fetch_hot_search_index returns 10 items\n- rank 0 indicates pinned content\n- Recommend caching for 5-10 minutes",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_hot_search_summary_api_v1_weibo_web_v2_fetch_hot_search_summary_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_hot_search_summary",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0015 },
        },
    },
});
