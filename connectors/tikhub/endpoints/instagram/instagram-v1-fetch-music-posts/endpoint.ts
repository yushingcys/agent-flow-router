// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V1: Get posts using specific music",
        summary: "Get posts using specific music",
        description:
            "### Purpose:\n- Get Reels and posts using specific music/audio\n### Parameters:\n- music_id: Music ID (alternative to music_url)\n- music_url: Music URL, ID will be extracted automatically (alternative to music_id)\n- max_id: Pagination cursor, omit for first request\n### Return:\n- `items`: Posts list\n- `metadata`: Music metadata\n- `paging_info`: Pagination info",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_music_posts_api_v1_instagram_v1_fetch_music_posts_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v1/fetch_music_posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
