// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok App V3: Get hashtag search results of specified keywords",
        summary: "Get hashtag search results of specified keywords",
        description:
            "### Purpose:\n- Get hashtag search results of specified keywords\n### Parameters:\n- keyword: Keyword\n- offset: Offset\n- count: Number\n### Return:\n- Hashtag search results",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_hashtag_search_result_api_v1_tiktok_app_v3_fetch_hashtag_search_result_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_hashtag_search_result",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
