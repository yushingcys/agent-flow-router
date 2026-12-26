// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get music (audio) posts",
        summary: "Get music (audio) posts",
        description:
            "### Purpose:\n- Get Reels using a specific audio (background music), with pagination\n### Parameters:\n- audio_cluster_id: Audio ID, obtainable from Reels audio field\n- max_id: Pagination cursor from previous response, omit for first request\n### Return:\n- `data`: Reels list using the audio with pagination cursor",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_music_posts_api_v1_instagram_v3_get_music_posts_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_music_posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
