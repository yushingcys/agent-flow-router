// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get current hot topics",
        summary: "Get current hot topics",
        description:
            "### Purpose:\n- Get Douyin real-time hot topics and trending topics leaderboard\n### Return:\n- Topic name, topic index, rank change and other information",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_current_hot_topic_api_v1_douyin_index_fetch_current_hot_topic_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/index/fetch_current_hot_topic",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
