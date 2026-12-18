// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Similar User Recommendations",
        summary: "Similar User Recommendations",
        description:
            "### Purpose:\n- Similar User Recommendations\n### Parameters:\n- sec_uid: User sec_uid\n- page_token: Page token, not required for the first request, for subsequent requests, pass the next_page_token value from the previous response.\n### Return:\n- Similar User Recommendations",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_similar_user_recommendations_api_v1_tiktok_app_v3_fetch_similar_user_recommendations_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_similar_user_recommendations",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
