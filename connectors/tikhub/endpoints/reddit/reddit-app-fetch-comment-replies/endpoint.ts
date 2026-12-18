// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Reddit APP: Fetch Reddit APP Comment Replies (Sub-comments)",
        summary: "Fetch Reddit APP Comment Replies (Sub-comments)",
        description:
            '### Purpose:\n- Fetch replies (sub-comments/second-level comments) under a specified Reddit APP comment\n- Use this endpoint when a comment node has more.cursor field to get its sub-comments\n### Parameters:\n- post_id: Post ID, format like "t3_XXXXXX"\n- cursor: Comment cursor from the more.cursor field in comment data, format like "commenttree:ex:(xxx)"\n- sort_type: Sort method, supports CONFIDENCE, NEW, TOP, HOT, CONTROVERSIAL, OLD, RANDOM\n### Returns:\n- JSON data of replies under the specified comment, containing:\n  - List of sub-comments\n  - Detailed information for each sub-comment (content, author, upvotes, etc.)\n  - Pagination information\n### Usage Steps:\n1. First call fetch_post_comments to get top-level comments\n2. Find comment nodes with sub-comments (childCount > 0)\n3. Get the more.cursor value from that node\n4. Use that cursor to call this endpoint to fetch sub-comments\n### Note:\n- cursor value comes from the more.cursor field in comment data\n- Path example: $.data.postInfoById.commentForest.trees[*].more.cursor\n- cursor format example: "commenttree:ex:(RjiJd"',
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_comment_replies_api_v1_reddit_app_fetch_comment_replies_get",
        categories: ["reddit"],
    },
    request: {
        method: "GET",
        path: "/api/v1/reddit/app/fetch_comment_replies",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
