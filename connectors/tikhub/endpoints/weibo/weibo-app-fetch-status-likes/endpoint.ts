// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get post likes",
        summary: "Get post likes",
        description:
            "### Purpose:\n- Get the like list of specified post (also works for video likes).\n### Parameters:\n- status_id: Post ID or Video ID (required)\n- attitude_type: Like type filter\n    - 0: All (default)\n    - 1: Like\n    - 2: Happy\n    - 3: Surprise\n    - 4: Sad\n    - 5: Angry\n    - 6: Reward\n    - 8: Hug\n### Return:\n- Like list data, including liker info, like type, etc.\n### Note:\n- About 50 likes per page",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_status_likes_api_v1_weibo_app_fetch_status_likes_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/app/fetch_status_likes" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
