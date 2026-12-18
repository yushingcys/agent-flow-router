// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get user detail information",
        summary: "Get user detail information",
        description:
            "### Purpose:\n- Get detailed information of Weibo users, more complete than basic info, including verification info, tags, level, etc.\n### Parameters:\n- uid: User ID (required)\n### Return:\n- User detailed information data\n### Note:\n- Some information may not be available if user has set privacy protection",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_user_info_detail_api_v1_weibo_app_fetch_user_info_detail_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/app/fetch_user_info_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
