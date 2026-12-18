// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get home recommend feed",
        summary: "Get home recommend feed",
        description:
            '### Purpose:\n- Get the home recommend feed from Weibo.\n### Parameters:\n- page: Page number, don\'t pass for first page, pass "2" for second page, and so on\n- count: Items per page, default 15, max 50\n### Return:\n- Home recommend feed data\n### Note:\n- Recommended content based on hot topics and trending events',
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_home_recommend_feed_api_v1_weibo_app_fetch_home_recommend_feed_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/app/fetch_home_recommend_feed",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
