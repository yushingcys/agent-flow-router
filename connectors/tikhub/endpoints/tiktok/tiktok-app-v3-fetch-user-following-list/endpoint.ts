// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok App V3: Get following list of specified user",
        summary: "Get following list of specified user",
        description:
            '### Purpose:\n- Get following list of specified user\n### Parameters:\n- user_id: User ID, this is a pure numeric version of the user ID (one of user_id and sec_user_id)\n- sec_user_id: User sec_user_id, this is a mixed letter and number version ID (one of user_id and sec_user_id)\n- count: Number, do not exceed 20, keep it fixed.\n- min_time: Minimum time for paging, use default value 0 for the first request, and use the min_time value returned by the last request for subsequent requests.\n- page_token: Page token, use default value "" for the first request, and use the page_token value returned by the last request for subsequent requests.\n### Return:\n- Following list data',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_user_following_list_api_v1_tiktok_app_v3_fetch_user_following_list_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_user_following_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
