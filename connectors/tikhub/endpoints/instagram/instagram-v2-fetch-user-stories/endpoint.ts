// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Get user stories",
        summary: "Get user stories",
        description:
            "### Purpose:\n- Get current stories published by Instagram user\n- Stories expire after 24 hours\n### Parameters:\n- username: Username (either username or user_id required)\n- user_id: User ID (either username or user_id required)\n### Return:\n- `data.items`: List of stories with image/video URLs, publish time, etc.",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/fetch_user_stories_api_v1_instagram_v2_fetch_user_stories_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v2/fetch_user_stories" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
