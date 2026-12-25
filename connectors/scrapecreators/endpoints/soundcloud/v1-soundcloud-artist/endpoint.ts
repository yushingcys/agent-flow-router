// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators SoundCloud: Artist",
        summary:
            "Fetches detailed information about a SoundCloud artist by its handle or URL.",
        description:
            "Fetches detailed information about a SoundCloud artist by its handle or URL. Returns artist metadata including id, name, followers, etc",
        docsUrl: "https://docs.scrapecreators.com/v1/soundcloud/artist",
        categories: ["soundcloud"],
    },
    request: { method: "GET", path: "/v1/soundcloud/artist" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
