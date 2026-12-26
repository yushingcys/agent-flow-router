// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Apple Music: Album",
        summary:
            "Retrieves public Apple Music album details, including title, artist, artwork, release info, tracks, and more by the artist.",
        description:
            "Retrieves public Apple Music album details, including title, artist, artwork, release info, tracks, and more by the artist.",
        docsUrl: "https://docs.scrapecreators.com/v1/apple-music/album",
        categories: ["apple-music"],
    },
    request: { method: "GET", path: "/v1/apple-music/album" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
