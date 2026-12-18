// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get user posts list",
        summary: "Get user posts list",
        description:
            "### Purpose:\n- Get user posts list with pagination support\n### Parameters:\n- user_id: Instagram user ID\n- count: Count per page, default 12\n- max_id: Pagination cursor, omit for first request\n### Return:\n- `items`: Posts list\n- `more_available`: Whether more data available\n- `next_max_id`: Next page cursor",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_user_posts_api_v1_instagram_v1_fetch_user_posts_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v1/fetch_user_posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
