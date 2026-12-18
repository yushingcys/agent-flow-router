// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get user profile feed",
        summary: "Get user profile feed",
        description:
            "### Purpose:\n- Get the profile feed of specified user.\n### Parameters:\n- uid: User ID (required)\n- since_id: Pagination cursor, don't pass for first request, use returned since_id for subsequent requests\n### Return:\n- User profile feed data\n### Note:\n- If user has set privacy protection, feed may not be available\n- Uses cursor pagination (since_id), not page numbers",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_user_profile_feed_api_v1_weibo_app_fetch_user_profile_feed_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/app/fetch_user_profile_feed",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
