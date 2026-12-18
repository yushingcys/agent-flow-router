// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get user like video data",
        summary: "Get user like video data",
        description:
            "### Purpose:\n- Get user like video data\n### Parameters:\n- sec_user_id: User sec_user_id\n- max_cursor: Maximum cursor\n- counts: Number per page\n- cookie: Optional, your valid Douyin web login Cookie. Omit for guest access. If guest access cannot load further pages, provide your Cookie and continue with the returned max_cursor.\n### Return:\n- User video data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_user_like_videos_api_v1_douyin_web_fetch_user_like_videos_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/web/fetch_user_like_videos",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
