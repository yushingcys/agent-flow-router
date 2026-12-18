// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get user posts list V2",
        summary: "Get user posts list V2",
        description:
            "### Purpose:\n- Get user posts list with pagination\n### Parameters:\n- user_id: Instagram user ID\n- count: Count per page, default 12\n- end_cursor: Pagination cursor, omit for first request\n### Return:\n- GraphQL style response with `data.user.edge_owner_to_timeline_media`",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_user_posts_v2_api_v1_instagram_v1_fetch_user_posts_v2_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v1/fetch_user_posts_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
