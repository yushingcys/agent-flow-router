// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Spotify: Podcast",
        summary:
            "Retrieves detailed information about a Spotify podcast by its id or URL.",
        description:
            "Retrieves detailed information about a Spotify podcast by its id or URL. Spotify calls podcasts shows internally, so Spotify podcast URLs use /show/.",
        docsUrl: "https://docs.scrapecreators.com/v1/spotify/podcast",
        categories: ["spotify"],
    },
    request: { method: "GET", path: "/v1/spotify/podcast" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
