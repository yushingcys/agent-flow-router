// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Spotify: Playlist",
        summary:
            "Retrieves public Spotify playlist metadata and up to 50 tracks by playlist id or URL.",
        description:
            "Retrieves public Spotify playlist metadata and up to 50 tracks by playlist id or URL. For playlists with more tracks, pass the returned cursor into the next request until cursor is null.",
        docsUrl: "https://docs.scrapecreators.com/v1/spotify/playlist",
        categories: ["spotify"],
    },
    request: { method: "GET", path: "/v1/spotify/playlist" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
