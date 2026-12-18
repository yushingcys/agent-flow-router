// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Weibo AI Search",
        summary: "Weibo AI Search",
        description:
            "### Purpose:\n- Get search results through Weibo AI intelligent search.\n### Parameters:\n- query: Search keyword (required, recommend using topic format #TopicName#)\n### Return:\n- AI search results, including recommended content, related topics\n### Note:\n- AI search results are personalized based on user behavior",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_ai_search_api_v1_weibo_web_v2_fetch_ai_search_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/web_v2/fetch_ai_search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
