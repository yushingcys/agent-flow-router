// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get comment replies",
        summary: "Get comment replies",
        description:
            '### Purpose:\n- Get Instagram comment\'s child comments (replies) list\n- Support pagination to fetch all replies\n- Parent comment\'s comment_id can be obtained from get_post_comments API\n### Parameters:\n- media_id: Post media ID (numeric ID, required), can be obtained via `/shortcode_to_media_id` endpoint\n- comment_id: Parent comment ID (required, get `pk` field from get_post_comments response)\n- min_id: Pagination cursor, omit for first request, get from previous response `data.next_min_child_cursor`\n### Return:\n- `data.child_comments`: Child comments list\n    - `user`: Commenter info\n    - `text`: Comment text\n    - `created_at`: Comment timestamp\n    - `comment_like_count`: Comment likes count\n    - `pk`: Comment ID\n- `data.next_min_child_cursor`: Next page cursor (use as min_id in next request)\n- `data.has_more_tail_child_comments`: Whether has more child comments\n- `data.num_tail_child_comments`: Remaining child comments count\n### Pagination usage:\n1. First request: Pass `media_id` and `comment_id` parameters\n2. Get `data.next_min_child_cursor` from response\n3. Next request: Pass `next_min_child_cursor` as-is to `min_id` parameter (no pre-processing needed, the API handles unescaping automatically)\n4. Repeat steps 2-3 until `data.has_more_tail_child_comments` is false\n\n### Note:\n- `min_id` may be an escaped JSON string (e.g. `{"key":"val"}`), just pass it as-is, the API handles unescaping internally',
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_comment_replies_api_v1_instagram_v3_get_comment_replies_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v3/get_comment_replies",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
