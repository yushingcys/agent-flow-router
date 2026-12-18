// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Lemon8 App: Get following list of specified user",
        summary: "Get following list of specified user",
        description:
            "### Purpose:\n- Get following list of specified user\n### Parameters:\n- user_id: User ID, can be obtained from the interface `/lemon8/app/get_user_id`\n- cursor: Pagination parameter, can be obtained from the return result of the last request. It is empty for the first request, and the cursor returned by the last request is used for subsequent requests.\n### Return:\n- Following list",
        docsUrl:
            "https://api.tikhub.io/#/Lemon8-App-API/fetch_user_following_list_api_v1_lemon8_app_fetch_user_following_list_get",
        categories: ["lemon8"],
    },
    request: {
        method: "GET",
        path: "/api/v1/lemon8/app/fetch_user_following_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
