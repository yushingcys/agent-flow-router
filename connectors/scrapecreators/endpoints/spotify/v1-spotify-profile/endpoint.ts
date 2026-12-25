// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Spotify: Profile",
        summary: "Get a public Spotify user profile by URL.",
        description:
            "Get a public Spotify user profile by URL. If Spotify hides follow counts, both are null. The following count is also null if unavailable. Public playlists are a preview, not a complete or paginated list. The profile includes up to 10 publicly visible recently played artists, or null if unavailable. This is not track history.",
        docsUrl: "https://docs.scrapecreators.com/v1/spotify/profile",
        categories: ["spotify"],
    },
    request: { method: "GET", path: "/v1/spotify/profile" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
