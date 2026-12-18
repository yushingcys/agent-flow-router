// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Get user info by user ID",
        summary: "Get user info by user ID",
        description:
            "### Purpose:\n- Get user info by Instagram user ID\n- Can be used to convert user ID to username and get full profile\n### Parameters:\n- user_id: User ID\n### Return:\n- `pk`/`pk_id`: User ID\n- `username`: Username\n- `full_name`: Full name\n- `is_private`: Whether account is private\n- `is_verified`: Whether account is verified\n- `profile_pic_url`: Profile picture URL\n- `biography`: Bio\n- `follower_count`: Followers count\n- `following_count`: Following count\n- `media_count`: Posts count",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/user_id_to_username_api_v1_instagram_v2_user_id_to_username_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v2/user_id_to_username",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
