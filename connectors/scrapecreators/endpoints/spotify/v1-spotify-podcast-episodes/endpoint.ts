// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Spotify: Podcast Episodes",
        summary: "Returns episodes for a Spotify podcast.",
        description:
            "Returns episodes for a Spotify podcast. Pass the cursor returned by a response to get the next page.",
        docsUrl: "https://docs.scrapecreators.com/v1/spotify/podcast/episodes",
        categories: ["spotify"],
    },
    request: { method: "GET", path: "/v1/spotify/podcast/episodes" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
