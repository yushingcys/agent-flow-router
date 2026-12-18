// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Get post likes",
        summary: "Get post likes",
        description:
            "### Purpose:\n- Get list of users who liked the post\n- Support pagination\n### Parameters:\n- code_or_url: Post shortcode or full URL\n- end_cursor: Pagination cursor from previous response\n### Return:\n- `data.items`: List of users who liked\n- `end_cursor`: Next page cursor",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/fetch_post_likes_api_v1_instagram_v2_fetch_post_likes_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v2/fetch_post_likes" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
