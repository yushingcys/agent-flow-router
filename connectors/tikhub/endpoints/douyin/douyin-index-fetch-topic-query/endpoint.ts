// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Topic search results",
        summary: "Topic search results",
        description:
            "### Purpose:\n- Search topics, get topic details and related data\n### Parameters:\n- keyword: Topic keyword\n- start_date/end_date: Date range in YYYYMMDD\n- app_name: Platform\n### Return:\n- Topic details, topic popularity, related video count, etc.",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_topic_query_api_v1_douyin_index_fetch_topic_query_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/index/fetch_topic_query" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
