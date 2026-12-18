// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili App: Get user info",
        summary: "Get user info",
        description:
            "### Purpose:\n- Get user info\n### Parameters:\n- user_id: User ID (required)\n### Return:\n- User info (including followers, following, videos count, etc.)",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-App-API/fetch_user_info_api_v1_bilibili_app_fetch_user_info_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/app/fetch_user_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
