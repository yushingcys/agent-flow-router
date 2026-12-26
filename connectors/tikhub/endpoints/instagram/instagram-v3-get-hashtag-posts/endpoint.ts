// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get hashtag posts",
        summary: "Get hashtag posts",
        description:
            "### Purpose:\n- Get posts under a hashtag, with pagination\n### Parameters:\n- tag: Hashtag keyword (without #)\n- max_id: Pagination cursor from previous response, omit for first request\n### Return:\n- `data`: Hashtag posts list with pagination cursor",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_hashtag_posts_api_v1_instagram_v3_get_hashtag_posts_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_hashtag_posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
