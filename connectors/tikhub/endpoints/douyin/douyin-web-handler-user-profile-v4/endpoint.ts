// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Web: Get information of specified user by sec_user_id (gender, age, live level、brand)",
        summary:
            "Get information of specified user by sec_user_id (gender, age, live level、brand)",
        description:
            "### Purpose:\n- Get information of specified user\n### Parameters:\n- sec_user_id: User sec_user_id\n### Return:\n- User information, including gender, age, live level, live room brand\n### Description:\n- gender: 1 male, 2 female, 0 unknown, in the live_user field.\n- age: in the user field, -1 unknown.",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/handler_user_profile_v4_api_v1_douyin_web_handler_user_profile_v4_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/handler_user_profile_v4",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.003 },
        },
    },
});
