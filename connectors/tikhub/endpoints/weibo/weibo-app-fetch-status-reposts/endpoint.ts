// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get post reposts",
        summary: "Get post reposts",
        description:
            "### Purpose:\n- Get the repost list of specified post (also works for video reposts).\n### Parameters:\n- status_id: Post ID or Video ID (required)\n- max_id: Pagination cursor, don't pass for first request, use returned max_id for subsequent requests\n### Return:\n- Repost list data, including repost content, reposter info, etc.\n- Contains max_id field for pagination\n### Note:\n- About 20 reposts per page\n- When no more reposts, max_id is empty or same",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_status_reposts_api_v1_weibo_app_fetch_status_reposts_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/app/fetch_status_reposts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
