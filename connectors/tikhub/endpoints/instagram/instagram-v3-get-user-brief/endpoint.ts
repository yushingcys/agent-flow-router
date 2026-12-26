// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get user brief info",
        summary: "Get user brief info",
        description:
            "### Purpose:\n- Get Instagram user brief/hover card info\n- Returns core user info, faster response than get_user_profile\n- Suitable for batch fetching user summary info\n### Parameters:\n- user_id: Instagram user ID (numeric, required)\n- username: Instagram username (required)\n### Return:\n- `data.id`: User ID\n- `data.username`: Username\n- `data.full_name`: Full name\n- `data.biography`: Biography\n- `data.profile_pic_url`: Profile picture URL\n- `data.is_verified`: Whether verified\n- `data.is_private`: Whether private account\n- `data.edge_followed_by.count`: Followers count\n- `data.edge_follow.count`: Following count\n- `data.edge_owner_to_timeline_media`: Recent posts preview",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_user_brief_api_v1_instagram_v3_get_user_brief_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_user_brief" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
