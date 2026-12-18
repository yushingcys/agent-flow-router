// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili App: Get popular feed",
        summary: "Get popular feed",
        description:
            "### Purpose:\n- Get popular feed\n### Parameters:\n- idx: Page index (starting from 1)\n- last_param: Last video ID from previous page (for pagination)\n### Return:\n- Popular feed data",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-App-API/fetch_popular_feed_api_v1_bilibili_app_fetch_popular_feed_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/app/fetch_popular_feed" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
