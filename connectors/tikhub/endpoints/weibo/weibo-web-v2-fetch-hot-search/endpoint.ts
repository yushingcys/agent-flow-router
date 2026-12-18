// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get Weibo hot search ranking",
        summary: "Get Weibo hot search ranking",
        description:
            "### Purpose:\n- Get Weibo real-time hot search ranking data.\n### Parameters:\n- No additional parameters required\n### Return:\n- Hot search data, including realtime (real-time hot search), hotgov and other sections\n### Note:\n- Hot search updates frequently, recommend caching for 2-5 minutes",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_hot_search_api_v1_weibo_web_v2_fetch_hot_search_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/web_v2/fetch_hot_search" },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
