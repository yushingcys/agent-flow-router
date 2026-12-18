// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Reddit APP: Fetch Reddit Post Details in Batch (Max 5)",
        summary: "Fetch Reddit Post Details in Batch (Max 5)",
        description:
            '## Purpose:\n- Fetch post details in batch by post ID list\n- Support batch query for up to 5 posts\n- Optionally include context for specific comments\n\n## Parameters:\n- post_ids: Post IDs comma-separated, format like "t3_XXXXXX,t3_YYYYYY", max 5 posts\n- include_comment_id: Whether to include specific comment ID, default False\n- comment_id: Comment ID (used when include_comment_id is True), format like "t1_XXXXXX"\n\n## Returns:\n- Data containing detailed post information including:\n  - Post content, title, author\n  - Statistics (upvotes, comment count, etc.)\n  - Subreddit information\n  - Award information\n  - Media resources\n  - Recommendation reasons, etc.\n\n## Notes:\n- Maximum 5 posts per batch query\n- Error will be returned if exceeds 5 posts\n- **APP API ID format differs from Web API, requires type prefix**\n- Post ID prefix: t3_ (e.g., t3_1ojnh50)\n- Comment ID prefix: t1_ (e.g., t1_abcd123)',
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_post_details_batch_api_v1_reddit_app_fetch_post_details_batch_get",
        categories: ["reddit"],
    },
    request: {
        method: "GET",
        path: "/api/v1/reddit/app/fetch_post_details_batch",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.005 },
        },
    },
});
