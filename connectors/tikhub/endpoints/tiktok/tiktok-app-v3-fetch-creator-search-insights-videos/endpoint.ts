// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Creator Search Insights Videos",
        summary: "Creator Search Insights Videos",
        description:
            "### Purpose:\n- Get creator search insights related videos, query popular related videos for the search term\n### Parameters:\n- keyword: Search keyword, obtained from fetch_creator_search_insights or fetch_creator_search_insights_trend\n- offset: Pagination offset, default 0\n- count: Number per page, default 20\n### Return:\n- Related popular videos list",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_creator_search_insights_videos_api_v1_tiktok_app_v3_fetch_creator_search_insights_videos_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_creator_search_insights_videos",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
