// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Search music",
        summary: "Search music",
        description:
            "### Purpose:\n- Search available music on Instagram by keyword\n### Parameters:\n- keyword: Search keyword\n### Return:\n- `data.items`: List of music with title, artist, duration, audio ID, etc.",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/search_music_api_v1_instagram_v2_search_music_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v2/search_music" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
