// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get user all videos",
        summary: "Get user all videos",
        description:
            '### Purpose:\n- Get all videos published by specified user (waterfall layout).\n### Parameters:\n- uid: User ID (required)\n- cursor: Pagination cursor, pass "0" for first request, use returned next_cursor for subsequent requests\n### Return:\n- Video list data, including video title, cover, views, etc.\n- Contains next_cursor and has_more fields for pagination\n### Note:\n- Difference from collection APIs: this API gets user published videos, collection APIs get user collected videos',
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_user_video_list_api_v1_weibo_web_v2_fetch_user_video_list_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_user_video_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
