// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get post info (media_id or URL)",
        summary: "Get post info (media_id or URL)",
        description:
            "### Purpose:\n- Get post details by media ID or post URL\n- Returns complete post info including images/videos, likes, comments, author info, etc.\n### Parameters:\n- media_id: Post media ID (numeric ID), can be obtained via `/shortcode_to_media_id` endpoint\n- url: Post URL, e.g. `https://www.instagram.com/p/DUajw4YkorV/`, supports `/p/`, `/reel/`, `/reels/`, `/tv/` paths\n- **At least one of media_id or url is required; media_id wins if both provided**\n### Return:\n- `data.items`: Post info list (usually only one element)\n    - `id`: Post ID\n    - `code`: Post shortcode\n    - `media_type`: Media type (1=image, 2=video, 8=carousel)\n    - `like_count`: Likes count\n    - `comment_count`: Comments count\n    - `caption.text`: Post caption text\n    - `user`: Publisher info\n    - `image_versions2`: Image version list\n    - `video_versions`: Video version list (exists for videos)\n    - `carousel_media`: Carousel media list (exists for carousels)\n    - `taken_at`: Published timestamp",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_post_info_api_v1_instagram_v3_get_post_info_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_post_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
