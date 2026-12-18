// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Web: Get information of specified user by uid",
        summary: "Get information of specified user by uid",
        description:
            "### Purpose:\n- Get information of specified user by unique_id\n### Parameters:\n- uid: User uid, which is the short_id of the Douyin number\n### Return:\n- User information",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/handler_user_profile_v3_api_v1_douyin_web_handler_user_profile_v3_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/handler_user_profile_v3",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
