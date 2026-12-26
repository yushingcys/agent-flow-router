// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Apple Music: Search",
        summary:
            "Searches Apple Music and returns public result sections for artists, albums, songs, playlists, stations, and music videos.",
        description:
            "Searches Apple Music and returns public result sections for artists, albums, songs, playlists, stations, and music videos. Use type=song, album, artist, playlist, or all.",
        docsUrl: "https://docs.scrapecreators.com/v1/apple-music/search",
        categories: ["apple-music"],
    },
    request: { method: "GET", path: "/v1/apple-music/search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
