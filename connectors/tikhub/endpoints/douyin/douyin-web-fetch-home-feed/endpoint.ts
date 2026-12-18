// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get home feed data",
        summary: "Get home feed data",
        description:
            "### Purpose:\n- Get home feed data\n### Parameters:\n- count: Number, default is 10, it is recommended to keep it unchanged.\n- refresh_index: Refresh/paging index, start at 0 and +1 per page.\n    - refresh_index=0: refresh (first entry / pull-to-refresh)\n    - refresh_index>0: load-more (scroll down)\n- cookie: Optional, your web version of Douyin login Cookie. Returns a personalized feed for that account; returns a general guest feed if omitted.\n### Return:\n- Feed data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_home_feed_api_v1_douyin_web_fetch_home_feed_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/web/fetch_home_feed" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
