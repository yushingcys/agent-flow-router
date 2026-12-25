// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators SoundCloud: Artist Tracks",
        summary:
            "Fetches tracks/songs for a SoundCloud artist by handle or URL.",
        description:
            "Fetches tracks/songs for a SoundCloud artist by handle or URL. Returns the artist profile, track list, and pagination info from SoundCloud.",
        docsUrl: "https://docs.scrapecreators.com/v1/soundcloud/artist/tracks",
        categories: ["soundcloud"],
    },
    request: { method: "GET", path: "/v1/soundcloud/artist/tracks" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
