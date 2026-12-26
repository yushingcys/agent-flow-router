// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get user tagged posts",
        summary: "Get user tagged posts",
        description:
            "### Purpose:\n- Get Instagram user's tagged posts list\n- Posts where other users tagged this user\n- Support pagination\n### Parameters:\n- username: Instagram username (required)\n- first: Posts per page for forward pagination (default 12, max 50)\n- after: Forward pagination cursor, from previous response `data.page_info.end_cursor`\n- before: Backward pagination cursor, from previous response `data.page_info.start_cursor`\n- last: Posts per page for backward pagination, use with `before`\n- count: Number of posts for first request (default 12)\n### Return:\n- `data.edges`: Post list\n    - `node.id`: Post ID\n    - `node.code`: Post shortcode\n    - `node.display_url`: Display image URL\n    - `node.taken_at`: Published timestamp\n    - `node.like_count`: Likes count\n    - `node.comment_count`: Comments count\n    - `node.caption.text`: Post caption text\n    - `node.user`: Post author info\n- `data.page_info`: Pagination info\n    - `has_next_page`: Whether has next page\n    - `end_cursor`: Next page cursor (use as after parameter in next request)\n### Pagination usage:\n1. First request: Only pass `username` and `first` parameters\n2. Get `data.page_info.end_cursor` from response\n3. Next request: Pass `username`, `first`, and `after` (use end_cursor from previous)\n4. Repeat steps 2-3 until `data.page_info.has_next_page` is false",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_user_tagged_posts_api_v1_instagram_v3_get_user_tagged_posts_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v3/get_user_tagged_posts",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
