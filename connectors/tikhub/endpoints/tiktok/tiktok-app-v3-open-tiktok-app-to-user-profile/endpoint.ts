// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok App V3: Generate TikTok share link, call TikTok APP, and jump to the specified user profile",
        summary:
            "Generate TikTok share link, call TikTok APP, and jump to the specified user profile",
        description:
            "### Purpose:\n- Generate TikTok share link, call TikTok APP, and jump to the specified user profile\n\n### Parameters:\n- uid: User id, obtained from the user profile interface.\n- Note: If you cannot jump, please make sure that the APP is running in the background.\n\n### Return:\n- Share link",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/open_tiktok_app_to_user_profile_api_v1_tiktok_app_v3_open_tiktok_app_to_user_profile_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/open_tiktok_app_to_user_profile",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
