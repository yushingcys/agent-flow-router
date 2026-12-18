// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get user data by username V2",
        summary: "Get user data by username V2",
        description:
            "### Purpose:\n- Get user data by Instagram username\n### Parameters:\n- username: Instagram username\n### Return:\n- User information object with main fields:\n  - `id`: User ID\n  - `username`: Username\n  - `full_name`: Full name\n  - `biography`: Bio\n  - `bio_links`: Bio links list\n  - `edge_followed_by`: Followers count {count: xxx}\n  - `edge_follow`: Following count {count: xxx}\n  - `profile_pic_url`: Profile picture URL\n  - `profile_pic_url_hd`: HD profile picture URL\n  - `is_private`: Whether account is private\n  - `is_verified`: Whether account is verified\n  - `external_url`: External link\n  - `is_business_account`: Whether business account\n  - `is_professional_account`: Whether professional account\n  - `highlight_reel_count`: Highlights count\n  - `edge_owner_to_timeline_media`: Timeline media (contains recent 12 posts)\n  - `status`: Request status\n  - `attempts`: Retry attempts",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_user_info_by_username_v2_api_v1_instagram_v1_fetch_user_info_by_username_v2_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v1/fetch_user_info_by_username_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
