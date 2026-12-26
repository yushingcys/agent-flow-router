// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get user stories",
        summary: "Get user stories",
        description:
            "### Purpose:\n- Get Instagram user's Stories list\n- Stories displayed when clicking on user's profile picture (published within 24 hours)\n### Parameters:\n- username: Instagram username (required)\n### Return:\n- `data.reels_media`: Stories list (grouped by user)\n    - `id`: User ID\n    - `user`: User info\n        - `username`: Username\n        - `full_name`: Full name\n        - `profile_pic_url`: Profile picture URL\n    - `items`: Stories item list\n        - `id`: Story ID\n        - `pk`: Story PK\n        - `taken_at`: Published timestamp\n        - `media_type`: Media type (1=image, 2=video)\n        - `image_versions2`: Image version list\n        - `video_versions`: Video version list (exists for videos)\n        - `story_cta`: Story link (if any)\n- `data.reels`: Stories detailed info\n### Note:\n- Stories have a 24-hour expiration, cannot be fetched after expiration\n- Private account's Stories require following to view",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_user_stories_api_v1_instagram_v3_get_user_stories_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_user_stories" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
