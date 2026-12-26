// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get post likes",
        summary: "Get post likes",
        description:
            "### Purpose:\n- Get list of users who liked an Instagram post\n### Parameters:\n- code: Post shortcode (from post URL, e.g. instagram.com/p/{code}/)\n### Return:\n- `data.users`: List of users who liked\n### Note:\n- Web likes list is returned in one shot, no pagination",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_post_likes_api_v1_instagram_v3_get_post_likes_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_post_likes" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
