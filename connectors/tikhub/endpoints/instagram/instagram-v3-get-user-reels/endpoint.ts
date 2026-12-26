// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get user reels",
        summary: "Get user reels",
        description:
            "### Purpose:\n- Get Instagram user's Reels list\n- Support pagination to fetch all user's Reels\n### Parameters:\n- username: Instagram username (required)\n- first: Reels per page for forward pagination (default 12, max 50)\n- after: Forward pagination cursor, from previous response `data.page_info.end_cursor`\n- before: Backward pagination cursor, from previous response `data.page_info.start_cursor`\n- last: Reels per page for backward pagination, use with `before`\n- page_size: Videos per page (default 12)\n### Return:\n- `data.edges`: Reels list\n    - `node.media`: Reels media info\n        - `code`: Post shortcode\n        - `pk`: Post ID\n        - `like_count`: Likes count\n        - `comment_count`: Comments count\n        - `play_count`: Play count\n        - `caption.text`: Description text\n        - `user`: Publisher info\n        - `video_versions`: Video version list\n        - `image_versions2`: Cover image version list\n- `data.page_info`: Pagination info\n    - `has_next_page`: Whether has next page\n    - `end_cursor`: Next page cursor (use as after parameter in next request)\n### Pagination usage:\n1. First request: Only pass `username` and `first` parameters\n2. Get `data.page_info.end_cursor` from response\n3. Next request: Pass `username`, `first`, and `after` (use end_cursor from previous)\n4. Repeat steps 2-3 until `data.page_info.has_next_page` is false",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_user_reels_api_v1_instagram_v3_get_user_reels_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_user_reels" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
