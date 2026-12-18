// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Get comment replies",
        summary: "Get comment replies",
        description:
            "### Purpose:\n- Get list of replies to a comment\n- Need to get comment ID from fetch_post_comments first\n- Support pagination\n### Parameters:\n- code_or_url: Post shortcode or full URL\n- comment_id: Comment ID\n- pagination_token: Pagination token from previous response\n### Return:\n- `data.items`: List of replies\n- `pagination_token`: Next page token",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/fetch_comment_replies_api_v1_instagram_v2_fetch_comment_replies_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v2/fetch_comment_replies",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
