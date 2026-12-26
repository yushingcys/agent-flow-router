// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators SoundCloud: Track",
        summary:
            "Fetches detailed information about a SoundCloud track/song by URL.",
        description:
            "Fetches detailed information about a SoundCloud track/song by URL. Returns track title, plays, likes, reposts, comments, artwork, artist, and other SoundCloud metadata.",
        docsUrl: "https://docs.scrapecreators.com/v1/soundcloud/track",
        categories: ["soundcloud"],
    },
    request: { method: "GET", path: "/v1/soundcloud/track" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
