// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get location posts",
        summary: "Get location posts",
        description:
            "### Purpose:\n- Get Instagram location-related posts\n- Support sorting by top or latest\n- Location ID can be obtained from search API (search_places) or post details\n### Parameters:\n- location_id: Location ID (numeric)\n- tab: Post sort order\n    - `ranked`: Top posts (default)\n    - `recent`: Latest posts\n- first: Posts per page (default 12, max 50)\n- after: Pagination cursor from previous response `page_info.end_cursor`\n- page_size_override: Posts per page (default 12)\n### Return:\n- `data.sections`: Post section list\n    - `layout_content.medias`: Media list\n        - `media.id`: Post ID\n        - `media.code`: Post shortcode\n        - `media.media_type`: Media type (1=image, 2=video, 8=carousel)\n        - `media.like_count`: Likes count\n        - `media.comment_count`: Comments count\n        - `media.caption.text`: Post caption text\n        - `media.user`: Publisher info\n- `data.next_max_id`: Next page cursor\n- `data.next_page`: Next page info\n- `data.more_available`: Whether has more content",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_location_posts_api_v1_instagram_v3_get_location_posts_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_location_posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
