// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get Weibo comments",
        summary: "Get Weibo comments",
        description:
            "### Purpose:\n- Get the first-level comment list of specified post.\n### Parameters:\n- id: Weibo post ID (required)\n- count: Number of comments (default 10)\n- max_id: Pagination cursor, pass empty for first request, use returned max_id for subsequent requests\n### Return:\n- Comment list data, including comment content, commenter info, likes count\n- Contains max_id field for pagination\n### Note:\n- When no more comments, max_id is empty",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_post_comments_api_v1_weibo_web_v2_fetch_post_comments_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_post_comments",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
