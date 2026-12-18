// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get Weibo sub-comments",
        summary: "Get Weibo sub-comments",
        description:
            "### Purpose:\n- Get the reply (sub-comment) list of a specified comment.\n### Parameters:\n- id: Main comment ID (required)\n- count: Number of sub-comments (default 10)\n- max_id: Pagination cursor, pass empty for first request, use returned max_id for subsequent requests\n### Return:\n- Sub-comment list data, including reply content, replier info, likes count\n- Contains max_id field for pagination\n### Note:\n- Difference from fetch_post_comments: this API gets replies to comments, not main comments of posts",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_post_sub_comments_api_v1_weibo_web_v2_fetch_post_sub_comments_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_post_sub_comments",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
