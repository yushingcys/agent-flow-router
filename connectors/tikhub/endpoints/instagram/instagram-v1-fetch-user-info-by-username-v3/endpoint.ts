// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get user data by username V3",
        summary: "Get user data by username V3",
        description:
            "### Purpose:\n- Get user data by Instagram username with more details\n### Parameters:\n- username: Instagram username\n### Return:\n- User information object with main fields:\n  - `pk/id`: User ID\n  - `username`: Username\n  - `full_name`: Full name\n  - `biography`: Bio\n  - `bio_links`: Bio links list\n  - `follower_count`: Followers count\n  - `following_count`: Following count\n  - `media_count`: Media count\n  - `profile_pic_url`: Profile picture URL\n  - `hd_profile_pic_url_info`: HD profile picture URL info\n  - `is_private`: Whether account is private\n  - `is_verified`: Whether account is verified",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_user_info_by_username_v3_api_v1_instagram_v1_fetch_user_info_by_username_v3_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v1/fetch_user_info_by_username_v3",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
