// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Weibo AI Search Content Extension",
        summary: "Weibo AI Search Content Extension",
        description:
            "### Purpose:\n- Get content extensions related to keyword (related questions, blogger recommendations, reference posts).\n### Parameters:\n- keyword: Search keyword (required, recommend using topic format #TopicName#)\n### Return:\n- HTML format extension content, including related questions, blogger recommendations, reference posts\n### Note:\n- Returned content is in HTML format, requires HTML parsing\n- HTML structure may change, need proper error handling",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_ai_related_search_api_v1_weibo_web_v2_fetch_ai_related_search_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_ai_related_search",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
