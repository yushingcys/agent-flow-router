// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok App V3: Get user search results of specified keywords",
        summary: "Get user search results of specified keywords",
        description:
            "### Purpose:\n- Get user search results of specified keywords\n### Parameters:\n- keyword: Keyword\n- offset: Offset\n- count: Number\n- user_search_follower_count（Sort by number of followers）:\n    - Empty-Unlimited,\n    - ZERO_TO_ONE_K = 0-1K,\n    - ONE_K_TO_TEN_K-1K = 1K-10K,\n    - TEN_K_TO_ONE_H_K = 10K-100K,\n    - ONE_H_K_PLUS = 100K and above\n- user_search_profile_type（Sort by account type）:\n    - Empty-Unlimited,\n    - VERIFIED = Verified user\n- user_search_other_pref（Sort by other preferences）:\n    - USERNAME = Sort by username relevance\n### Return:\n- User search results",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_user_search_result_api_v1_tiktok_app_v3_fetch_user_search_result_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_user_search_result",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
