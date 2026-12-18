// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get video featured feed",
        summary: "Get video featured feed",
        description:
            '### Purpose:\n- Get the featured video feed from Weibo video section.\n### Parameters:\n- page: Page number, don\'t pass for first page, pass "2" for second page, and so on\n### Return:\n- Featured video feed data, including video list, etc.\n### Note:\n- About 20 videos per page',
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_video_featured_feed_api_v1_weibo_app_fetch_video_featured_feed_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/app/fetch_video_featured_feed",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
