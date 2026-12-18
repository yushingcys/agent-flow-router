// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get Weibo social ranking",
        summary: "Get Weibo social ranking",
        description:
            "### Purpose:\n- Get Weibo social ranking data (current affairs, social hotspots, livelihood topics).\n### Parameters:\n- No additional parameters required\n### Return:\n- Social topic list, including topic, heat value, rank, category\n### Note:\n- Social hotspots change rapidly, recommend caching for 2-5 minutes",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_social_ranking_api_v1_weibo_web_v2_fetch_social_ranking_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_social_ranking",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
