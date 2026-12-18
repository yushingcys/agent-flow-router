// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get user information",
        summary: "Get user information",
        description:
            "### Purpose:\n- Get basic information of Weibo users, including nickname, avatar, bio, following count, followers count, etc.\n### Parameters:\n- uid: User ID (required)\n### Return:\n- User basic information data\n### Note:\n- Some information may not be available if user has set privacy protection",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_user_info_api_v1_weibo_app_fetch_user_info_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/app/fetch_user_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
