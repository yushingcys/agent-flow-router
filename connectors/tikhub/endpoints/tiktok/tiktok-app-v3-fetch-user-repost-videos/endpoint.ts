// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Get user repost video data",
        summary: "Get user repost video data",
        description:
            "### Purpose:\n- Get user repost video data\n### Parameters:\n- user_id: User id, which can be obtained through the handler_user_profile endpoint, with the keyword uid in the response.\n- offset: Offset\n- count: Number\n### Return:\n- User repost video data",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_user_repost_videos_api_v1_tiktok_app_v3_fetch_user_repost_videos_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_user_repost_videos",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
