// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Creator Search Insights",
        summary: "Creator Search Insights",
        description:
            '### Purpose:\n- Get creator search insights data, used to understand trending search topics and creative inspiration\n### Parameters:\n- offset: Pagination offset, default 0\n- limit: Number per page, default 20\n- tab: Tab type, options:\n    - all: All\n    - content_gap: Content gap\n    - follower_searched: Follower searched\n    - life_style: Life style\n    - topics: Topics\n    - challenges: Challenges\n    - sounds: Sounds\n    - hashtags: Hashtags\n- language_filters: Language filters, separated by comma, options: id, de, en, es, fr, pt, vi, tr, ar, th, ja, ko\n- category_filters: Category filters, separated by comma, options: Gaming, Fashion, Tourism, Science, Food, Sports\n- creator_source: Creator source, default "general_search"\n- force_refresh: Force refresh, default False\n### Return:\n- Creator search insights data',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_creator_search_insights_api_v1_tiktok_app_v3_fetch_creator_search_insights_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_creator_search_insights",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
