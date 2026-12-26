// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Search hashtags",
        summary: "Search hashtags",
        description:
            "### Purpose:\n- Instagram hashtag search API\n- Returns only hashtag search results\n### Parameters:\n- query: Search keyword\n- rank_token: Rank token from previous search response for pagination\n### Return:\n- `data.hashtags`: Hashtag search results\n- `data.rank_token`: Rank token\n- `data.see_more`: See more info\n- `data.inform_module`: Inform module",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/search_hashtags_api_v1_instagram_v3_search_hashtags_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/search_hashtags" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
