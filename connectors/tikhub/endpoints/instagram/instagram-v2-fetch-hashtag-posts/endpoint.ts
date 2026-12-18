// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Get hashtag posts",
        summary: "Get hashtag posts",
        description:
            '### Purpose:\n- Get posts under specified hashtag\n- Support filtering by top, recent, or reels only\n- Support pagination\n### Parameters:\n- keyword: Hashtag keyword (without #)\n- feed_type: Feed type "top", "recent", or "reels", default top\n- pagination_token: Pagination token from previous response\n### Return:\n- `data.items`: List of posts\n- `pagination_token`: Next page token',
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/fetch_hashtag_posts_api_v1_instagram_v2_fetch_hashtag_posts_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v2/fetch_hashtag_posts",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
