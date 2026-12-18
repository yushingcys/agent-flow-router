// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Get user posts",
        summary: "Get user posts",
        description:
            "### Purpose:\n- Get list of posts published by Instagram user\n- Support pagination\n### Parameters:\n- username: Username (either username or user_id required)\n- user_id: User ID (either username or user_id required)\n- pagination_token: Pagination token from previous response\n### Return:\n- `data.items`: List of posts\n- `pagination_token`: Next page token",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/fetch_user_posts_api_v1_instagram_v2_fetch_user_posts_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v2/fetch_user_posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
