// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Weibo topic search",
        summary: "Weibo topic search",
        description:
            "### Purpose:\n- Search Weibo topics, get topic name, cover, discussion count, read count.\n### Parameters:\n- query: Search keyword (required)\n- page: Page number (default 1)\n### Return:\n- Topic list with topic name, cover image, discussion count, read count\n### Note:\n- Count units (万/亿) are converted to integers",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_topic_search_api_v1_weibo_web_v2_fetch_topic_search_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/web_v2/fetch_topic_search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
