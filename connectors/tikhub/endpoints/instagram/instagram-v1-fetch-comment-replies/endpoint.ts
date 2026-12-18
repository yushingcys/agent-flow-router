// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get comment replies",
        summary: "Get comment replies",
        description:
            "### Purpose:\n- Get child comments (replies) under a specific comment with pagination\n### Parameters:\n- media_id: Post ID (Media ID)\n- comment_id: Parent comment ID (get from pk field in fetch_post_comments_v2 response)\n- min_id: Pagination cursor, omit for first request, get from previous response's `page_info.next_min_id`\n### Return:\n- `child_comments`: Child comment list, each comment contains:\n  - `pk`: Comment ID\n  - `text`: Comment content\n  - `created_at`/`created_at_utc`: Comment timestamp\n  - `user`: Commenter info (pk, username, full_name, is_verified, profile_pic_url, etc.)\n  - `comment_like_count`: Comment like count\n  - `parent_comment_id`: Parent comment ID\n  - `has_translation`: Has translation\n- `child_comment_count`: Total child comment count\n- `has_more_tail_child_comments`: Has more child comments\n- `next_min_child_cursor`: Next page cursor\n- `page_info`: Pagination info summary",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_comment_replies_api_v1_instagram_v1_fetch_comment_replies_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v1/fetch_comment_replies",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
