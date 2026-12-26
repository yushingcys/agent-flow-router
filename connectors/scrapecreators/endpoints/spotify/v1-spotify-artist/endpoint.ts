// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Spotify: Artist",
        summary:
            "Retrieves detailed information about a Spotify artist by their handle, including name, followers count, genres, and related artists.",
        description:
            "Retrieves detailed information about a Spotify artist by their handle, including name, followers count, genres, and related artists. Accepts a handle as input and returns artist metadata such as id, name, followers, genres, and related artists.",
        docsUrl: "https://docs.scrapecreators.com/v1/spotify/artist",
        categories: ["spotify"],
    },
    request: { method: "GET", path: "/v1/spotify/artist" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
