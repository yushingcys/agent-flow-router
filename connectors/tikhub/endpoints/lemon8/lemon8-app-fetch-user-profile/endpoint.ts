// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Lemon8 App: Get information of specified user",
        summary: "Get information of specified user",
        description:
            "### Purpose:\n- Get information of specified user\n### Parameters:\n- user_id: User ID, can be obtained from the interface `/lemon8/app/get_user_id`\n### Return:\n- User information",
        docsUrl:
            "https://api.tikhub.io/#/Lemon8-App-API/handler_user_profile_api_v1_lemon8_app_fetch_user_profile_get",
        categories: ["lemon8"],
    },
    request: { method: "GET", path: "/api/v1/lemon8/app/fetch_user_profile" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
