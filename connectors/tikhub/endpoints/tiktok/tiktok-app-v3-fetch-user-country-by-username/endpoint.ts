// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok App V3: Get user account country by username",
        summary: "Get user account country by username",
        description:
            "### Purpose:\n- Get user account country by username\n### Parameters:\n- username: Username, which can be obtained from the user's homepage link, for example: https://www.tiktok.com/@tiktok, the username is tiktok.\n### Return:\n- User account country",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_user_country_by_username_api_v1_tiktok_app_v3_fetch_user_country_by_username_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_user_country_by_username",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
