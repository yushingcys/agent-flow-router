// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok App V3: Get user_id and sec_user_id by Username",
        summary: "Get user_id and sec_user_id by Username",
        description:
            "### Purpose:\n- Get user_id and sec_user_id by Username\n### Parameters:\n- username: Username\n### Return:\n- User user_id and sec_user_id",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/get_user_id_and_sec_user_id_by_username_api_v1_tiktok_app_v3_get_user_id_and_sec_user_id_by_username_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/get_user_id_and_sec_user_id_by_username",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
