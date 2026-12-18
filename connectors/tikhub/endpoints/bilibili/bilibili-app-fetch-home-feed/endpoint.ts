// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili App: Get home feed",
        summary: "Get home feed",
        description:
            "### Purpose:\n- Get home feed (recommended videos)\n### Parameters:\n- idx: Page index, defaults to current timestamp\n- flush: Flush flag (0=normal load, 1=refresh)\n- pull: Pull to refresh\n### Return:\n- Home feed data",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-App-API/fetch_home_feed_api_v1_bilibili_app_fetch_home_feed_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/app/fetch_home_feed" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
