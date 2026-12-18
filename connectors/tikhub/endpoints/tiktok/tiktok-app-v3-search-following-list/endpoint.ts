// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Search following list",
        summary: "Search following list",
        description:
            "### Purpose:\n- Search following list of specified user, can be used to find whether there is a user with a specific nickname in the following of a certain user.\n### Parameters:\n- user_id: User ID, this is a pure numeric version of the user ID, which can be obtained through the get user info API.\n- keyword: Search keyword, the user's nickname contains the keyword to match.\n### Return:\n- Search result list",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/search_following_list_api_v1_tiktok_app_v3_search_following_list_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/search_following_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
