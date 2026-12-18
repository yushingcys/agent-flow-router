// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Get user info",
        summary: "Get user info",
        description:
            "### Purpose:\n- Get detailed Instagram user information\n- Support query by username or user ID\n### Parameters:\n- username: Username (either username or user_id required)\n- user_id: User ID (either username or user_id required)\n### Return:\n- `data`: User info including username, avatar, bio, followers, following, posts count, etc.\n- This endpoint returns user's about info including country, join date, verification status, etc.",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/fetch_user_info_api_v1_instagram_v2_fetch_user_info_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v2/fetch_user_info" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
