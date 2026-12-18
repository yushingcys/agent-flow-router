// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Weibo Web V2: Get Weibo similar search recommendations",
        summary: "Get Weibo similar search recommendations",
        description:
            "### Purpose:\n- Get similar search word recommendations based on keyword.\n### Parameters:\n- keyword: Search keyword (required, supports topic tag format like #TopicName#)\n### Return:\n- Similar search term list, including suggestion, search count\n### Note:\n- Similar word recommendations are relatively stable, can cache for 15-30 minutes",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_similar_search_api_v1_weibo_web_v2_fetch_similar_search_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_similar_search",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
