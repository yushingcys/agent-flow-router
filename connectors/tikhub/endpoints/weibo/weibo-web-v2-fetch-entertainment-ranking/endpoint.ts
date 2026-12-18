// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get Weibo entertainment ranking",
        summary: "Get Weibo entertainment ranking",
        description:
            "### Purpose:\n- Get Weibo entertainment ranking data (entertainment, film & TV, variety shows).\n### Parameters:\n- No additional parameters required\n### Return:\n- Entertainment topic list, including topic, heat value, rank, category\n### Note:\n- Recommend caching for 5-10 minutes",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_entertainment_ranking_api_v1_weibo_web_v2_fetch_entertainment_ranking_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_entertainment_ranking",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
