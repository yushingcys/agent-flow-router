// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get user info by user ID",
        summary: "Get user info by user ID",
        description:
            "### Purpose:\n- Get Instagram user info by user ID\n- Inverse operation of get_user_id_by_username (ID → user info)\n### Parameters:\n- user_id: Instagram user ID (numeric string)\n### Return:\n- `data.username`: Username\n- `data.full_name`: Full name\n- `data.pk` / `data.id`: User ID\n- `data.biography`: Biography\n- `data.profile_pic_url`: Profile picture URL\n- `data.follower_count`: Followers count\n- `data.is_private`: Whether private account\n- `data.is_verified`: Whether verified",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/user_id_to_username_api_v1_instagram_v3_user_id_to_username_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v3/user_id_to_username",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
