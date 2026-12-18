// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Get post comments",
        summary: "Get post comments",
        description:
            '### Purpose:\n- Get list of comments on the post\n- Support sorting by recent or popular\n- Support pagination\n### Parameters:\n- code_or_url: Post shortcode or full URL\n- sort_by: Sort by "recent" or "popular", default recent\n- pagination_token: Pagination token from previous response\n### Return:\n- `data.items`: List of comments\n- `pagination_token`: Next page token',
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/fetch_post_comments_api_v1_instagram_v2_fetch_post_comments_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v2/fetch_post_comments",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
