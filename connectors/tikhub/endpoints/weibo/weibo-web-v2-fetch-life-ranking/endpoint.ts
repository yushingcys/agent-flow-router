// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get Weibo life ranking",
        summary: "Get Weibo life ranking",
        description:
            "### Purpose:\n- Get Weibo life ranking data (food, travel, health, fashion).\n### Parameters:\n- No additional parameters required\n### Return:\n- Life topic list, including topic, heat value, rank, category\n### Note:\n- Recommend caching for 5-10 minutes",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_life_ranking_api_v1_weibo_web_v2_fetch_life_ranking_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/web_v2/fetch_life_ranking" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
