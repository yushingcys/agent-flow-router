// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Toutiao App: Get user_id from user profile",
        summary: "Get user_id from user profile",
        description:
            "### Purpose:\n- Get user_id from user profile\n### Parameters:\n- user_profile_url: User profile URL\n    - For example: https://www.toutiao.com/c/user/token/MS4wLjABAAAAwK6echNksY69R8l2vcZudupfhTItbGSGt-8ineO5UaB4L-djqkYDgB6TkAdMvrmW/\n### Return:\n- User ID",
        docsUrl:
            "https://api.tikhub.io/#/Toutiao-App-API/get_user_id_api_v1_toutiao_app_get_user_id_get",
        categories: ["news-search", "toutiao"],
    },
    request: { method: "GET", path: "/api/v1/toutiao/app/get_user_id" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
