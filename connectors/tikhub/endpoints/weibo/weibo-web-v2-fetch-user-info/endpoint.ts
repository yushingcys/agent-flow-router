// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get user information",
        summary: "Get user information",
        description:
            "### Purpose:\n- Get detailed information of Weibo users, including nickname, avatar, bio, following count, followers count.\n### Parameters:\n- uid: User ID (optional, choose one with custom)\n- custom: Custom username (optional, choose one with uid)\n### Return:\n- User detailed information data\n### Note:\n- At least one of uid and custom must be provided\n- If both provided, uid takes priority\n- It's recommended to use uid parameter first",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_user_info_api_v1_weibo_web_v2_fetch_user_info_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/web_v2/fetch_user_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
