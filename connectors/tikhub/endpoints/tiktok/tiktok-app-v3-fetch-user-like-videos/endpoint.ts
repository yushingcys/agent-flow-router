// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Get user like video data",
        summary: "Get user like video data",
        description:
            "### Purpose:\n- Get user like video data\n### Parameters:\n- sec_user_id: User sec_user_id\n- max_cursor: Maximum cursor, used for paging, the first page is 0, the second page is the max_cursor value in the first response.\n- count: Maximum count number\n### Return:\n- User video data",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_user_like_videos_api_v1_tiktok_app_v3_fetch_user_like_videos_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_user_like_videos",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
