// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Get user profile",
        summary: "Get user profile",
        description:
            "### Purpose:\n- Get user profile\n### Parameters:\n- secUid: User secUid\n- uniqueId: User uniqueId\n- At least one of secUid and uniqueId is provided, and uniqueId is preferred, that is, the username in the user's homepage link.\n### Return:\n- User profile",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_user_profile_api_v1_tiktok_web_fetch_user_profile_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/fetch_user_profile" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
