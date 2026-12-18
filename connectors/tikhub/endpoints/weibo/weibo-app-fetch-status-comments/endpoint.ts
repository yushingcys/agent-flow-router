// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Get post comments",
        summary: "Get post comments",
        description:
            "### Purpose:\n- Get the first-level comment list of specified post (also works for video comments).\n### Parameters:\n- status_id: Post ID or Video ID (required)\n- max_id: Pagination cursor, don't pass for first request, use returned max_id for subsequent requests\n    - max_id json path: $.data.moreInfo.params.max_id\n- sort_type: Comment sort type\n    - 0: Sort by popularity (default)\n    - 1: Sort by time\n### Return:\n- Comment list data, including comment content, commenter info, likes count, etc.\n- Contains max_id field for pagination\n### Note:\n- About 20 comments per page\n- When no more comments, max_id is empty or same",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_status_comments_api_v1_weibo_app_fetch_status_comments_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/app/fetch_status_comments" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
