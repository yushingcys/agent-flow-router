// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get user profile",
        summary: "Get user profile",
        description:
            "### Purpose:\n- Get complete Instagram user profile information\n- Including basic info, statistics, recent posts, etc.\n### Parameters:\n- username: Instagram username (required)\n\n### Return:\n- `data.user.id`: User ID\n- `data.user.username`: Username\n- `data.user.full_name`: Full name\n- `data.user.biography`: Biography\n- `data.user.external_url`: External URL\n- `data.user.profile_pic_url`: Profile picture URL (standard)\n- `data.user.profile_pic_url_hd`: Profile picture URL (HD)\n- `data.user.is_verified`: Whether verified\n- `data.user.is_private`: Whether private account\n- `data.user.edge_followed_by.count`: Followers count\n- `data.user.edge_follow.count`: Following count\n- `data.user.edge_owner_to_timeline_media.count`: Total posts count\n- `data.user.edge_felix_video_timeline.count`: Reels/videos count",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_user_profile_api_v1_instagram_v3_get_user_profile_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_user_profile" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
