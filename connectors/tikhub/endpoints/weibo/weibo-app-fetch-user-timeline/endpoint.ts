// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get user timeline",
        summary: "Get user timeline",
        description:
            '### Purpose:\n- Get the list of posts published by specified user, support pagination and multiple content filters.\n### Parameters:\n- uid: User ID (required)\n- page: Page number, starts from 1 (default 1)\n- filter_type: Filter type (default "all")\n    - all: All posts\n    - original: Original posts\n    - likes: Liked posts\n    - video: Video posts\n    - pic: Picture posts\n    - location: Location check-in posts\n    - month: Filter by time (must pass month parameter)\n- month: Time filter parameter, format YYYYMMDD (only used when filter_type=month)\n### Return:\n- Post list data, including post content, images, videos, etc.\n### Note:\n- If user has set privacy protection, post list may not be available\n- About 20 posts per page\n- When using time filter, must specify both filter_type=month and month parameter',
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_user_timeline_api_v1_weibo_app_fetch_user_timeline_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/app/fetch_user_timeline" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
