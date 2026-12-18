// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get user fans list",
        summary: "Get user fans list",
        description:
            "### Purpose:\n- Get the fans list of specified user (who follows the user).\n### Parameters:\n- uid: User ID (required)\n- page: Page number, starts from 0 (default 0)\n### Return:\n- Fans user list, including username, avatar, bio, followers count\n### Note:\n- Fans list affected by user privacy settings\n- page parameter starts from 0, not 1\n- Difference from fetch_user_following: this API gets who follows the user, fetch_user_following gets who user follows",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_user_fans_api_v1_weibo_web_v2_fetch_user_fans_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/web_v2/fetch_user_fans" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
