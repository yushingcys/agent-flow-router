// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get post info by shortcode",
        summary: "Get post info by shortcode",
        description:
            "### Purpose:\n- Get post details by shortcode\n- Shortcode is the identifier in the post URL, e.g., `DUajw4YkorV` from `https://www.instagram.com/p/DUajw4YkorV/`\n- Returns complete post info\n### Parameters:\n- code: Post shortcode (e.g., DUajw4YkorV, required)\n### Return:\n- `data.items`: Post info list\n    - `id`: Post ID\n    - `code`: Post shortcode\n    - `media_type`: Media type (1=image, 2=video, 8=carousel)\n    - `like_count`: Likes count\n    - `comment_count`: Comments count\n    - `caption.text`: Post caption text\n    - `user`: Publisher info\n    - `image_versions2`: Image version list\n    - `video_versions`: Video version list (exists for videos)\n    - `carousel_media`: Carousel media list (exists for carousels)\n    - `taken_at`: Published timestamp",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_post_info_by_code_api_v1_instagram_v3_get_post_info_by_code_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v3/get_post_info_by_code",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
