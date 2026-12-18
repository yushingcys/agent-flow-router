// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Web: Get information of specified user by sec_user_id",
        summary: "Get information of specified user by sec_user_id",
        description:
            "### Purpose:\n- Get information of specified user\n### Parameters:\n- sec_user_id: Required. Use the identifier after /user/ in an accessible profile URL, https://www.douyin.com/user/{sec_user_id}. This is not the Douyin ID or uid.\n### Return:\n- User information",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/handler_user_profile_api_v1_douyin_web_handler_user_profile_get",
        categories: ["douyin"],
    },
    request: { method: "GET", path: "/api/v1/douyin/web/handler_user_profile" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
