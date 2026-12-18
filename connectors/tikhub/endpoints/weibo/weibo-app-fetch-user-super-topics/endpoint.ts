// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get user super topics",
        summary: "Get user super topics",
        description:
            "### Purpose:\n- Get the super topics list that user participated in.\n### Parameters:\n- uid: User ID (required)\n- page: Page number, starts from 1 (default 1)\n### Return:\n- User's super topics list data\n### Note:\n- If user has set privacy protection, super topics list may not be available",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_user_super_topics_api_v1_weibo_app_fetch_user_super_topics_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/app/fetch_user_super_topics",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
