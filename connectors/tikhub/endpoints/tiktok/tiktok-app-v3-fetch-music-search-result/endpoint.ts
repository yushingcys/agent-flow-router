// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok App V3: Get music search results of specified keywords",
        summary: "Get music search results of specified keywords",
        description:
            "### Purpose:\n- Get music search results of specified keywords\n### Parameters:\n- keyword: Keyword\n- offset: Offset, starting from 0, the second page gets the cursor value from the response as the offset to continue the request.\n- count: Number, do not exceed 20\n- filter_by: Filter type, 0-All, 1-Title, 2-Author, default is 0-All\n- sort_type: Sort type, 0-Relatedness, 1-Most used, 2-Latest, 3-Shortest duration, 4-Longest duration, default is 0-Relatedness\n- region: Region, default is US-America, for optional values please refer to TikTok region codes or ISO 3166-1 alpha-2 country codes.\n### Return:\n- Music search results",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_music_search_result_api_v1_tiktok_app_v3_fetch_music_search_result_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_music_search_result",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
