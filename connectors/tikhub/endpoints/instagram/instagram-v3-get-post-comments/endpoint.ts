// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get post comments",
        summary: "Get post comments",
        description:
            '### Purpose:\n- Get Instagram post comment list\n- Support pagination to fetch all comments\n- Support sorting by popular or newest\n### Parameters:\n- code: Post shortcode (e.g., DUajw4YkorV, required)\n- min_id: Pagination cursor, omit for first request, get from previous response `data.next_min_id`\n- sort_order: Sort order\n    - `popular`: Sort by popular (default)\n    - `newest`: Sort by newest\n### Return:\n- `data.comments`: Comment list\n    - `user`: Commenter info\n    - `text`: Comment text\n    - `created_at`: Comment timestamp\n    - `comment_like_count`: Comment likes count\n    - `child_comment_count`: Child comments count\n- `data.next_min_id`: Next page cursor (use as min_id in next request)\n- `data.has_more_comments`: Whether has more comments\n- `data.comment_count`: Total comment count\n### Pagination usage:\n1. First request: Pass `code` parameter\n2. Get `data.next_min_id` from response\n3. Next request: Pass `next_min_id` as-is to `min_id` parameter (no pre-processing needed, the API handles unescaping automatically)\n4. Repeat steps 2-3 until `data.has_more_comments` is false\n\n### Note:\n- `min_id` is an escaped JSON string returned by the API (e.g., `"{"cached_comments_cursor":"xxx","bifilter_token":"xxx"}"`), just pass it as-is, the API handles unescaping internally',
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_post_comments_api_v1_instagram_v3_get_post_comments_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_post_comments" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
