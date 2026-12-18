// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Toutiao App: Get information of specified user",
        summary: "Get information of specified user",
        description:
            "### Purpose:\n- Get information of specified user\n### Parameters:\n- user_id: User ID, can be obtained from the following API:\n    - `/api/v1/toutiao/app/get_user_id`\n### Return:\n- User information",
        docsUrl:
            "https://api.tikhub.io/#/Toutiao-App-API/get_user_info_api_v1_toutiao_app_get_user_info_get",
        categories: ["news-search", "toutiao"],
    },
    request: { method: "GET", path: "/api/v1/toutiao/app/get_user_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
