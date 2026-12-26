// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Spotify: Search",
        summary:
            "Search Spotify for tracks, artists, albums, episodes, podcasts, and audiobooks.",
        description:
            "Search Spotify for tracks, artists, albums, episodes, podcasts, and audiobooks. Use type=podcasts when you need podcast ids for the podcast endpoints.",
        docsUrl: "https://docs.scrapecreators.com/v1/spotify/search",
        categories: ["spotify"],
    },
    request: { method: "GET", path: "/v1/spotify/search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
