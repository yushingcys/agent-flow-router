// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Flickr: Search",
        summary: "Searches the public Flickr website.",
        description:
            "Searches the public Flickr website. Use cursor to fetch the next page with the same query. Search ranking can shift between requests, so some results can repeat. List results can omit fields available in Post. The example shows one result from the page.",
        docsUrl: "https://docs.scrapecreators.com/v1/flickr/search",
        categories: ["flickr"],
    },
    request: { method: "GET", path: "/v1/flickr/search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
