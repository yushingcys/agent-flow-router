// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get explore feed",
        summary: "Get explore feed",
        description:
            "### Purpose:\n- Get Instagram Explore/Discover page recommended posts\n- Returns personalized recommended post list\n- Support pagination to fetch more recommendations\n### Parameters:\n- max_id: Pagination cursor, omit for first request, get from previous response `data.next_max_id`\n### Return:\n- `data.sectional_items`: Recommended content section list\n    - `layout_content.medias`: Media list\n        - `media.id`: Post ID\n        - `media.code`: Post shortcode\n        - `media.media_type`: Media type (1=image, 2=video, 8=carousel)\n        - `media.like_count`: Likes count\n        - `media.comment_count`: Comments count\n        - `media.caption.text`: Post caption text\n        - `media.user`: Publisher info\n        - `media.image_versions2`: Image version list\n        - `media.video_versions`: Video version list (exists for videos)\n- `data.next_max_id`: Next page cursor (use as max_id in next request)\n- `data.more_available`: Whether has more content\n### Pagination usage:\n1. First request: No parameters needed\n2. Get `data.next_max_id` from response\n3. Next request: Pass `max_id` (use next_max_id from previous)\n4. Repeat steps 2-3 until `data.more_available` is false",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_explore_api_v1_instagram_v3_get_explore_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_explore" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
