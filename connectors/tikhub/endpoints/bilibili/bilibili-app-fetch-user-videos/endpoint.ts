// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili App: Get user videos",
        summary: "Get user videos",
        description:
            "### Purpose:\n- Get user uploaded videos\n### Parameters:\n- user_id: User ID (required)\n- post_filter: Filter type (archive/season/contribute)\n- page: Page number\n- ps: Page size\n### Return:\n- User videos data",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-App-API/fetch_user_videos_api_v1_bilibili_app_fetch_user_videos_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/app/fetch_user_videos" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
