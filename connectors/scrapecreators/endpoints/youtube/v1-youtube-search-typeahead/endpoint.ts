// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators YouTube: Search Typeahead",
        summary:
            "Returns the live search suggestions YouTube displays while a user types.",
        description:
            "Returns the live search suggestions YouTube displays while a user types. Each result includes the suggested text and whether it is a normal query or a channel. When YouTube returns a channel suggestion, the response also includes its public channel ID, handle, name, and thumbnail.",
        docsUrl: "https://docs.scrapecreators.com/v1/youtube/search/typeahead",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/v1/youtube/search/typeahead" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
