// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Facebook: Marketplace Location Search",
        summary:
            "Searches Facebook Marketplace locations/cities and returns coordinates you can use with the Marketplace Search endpoint.",
        description:
            "Searches Facebook Marketplace locations/cities and returns coordinates you can use with the Marketplace Search endpoint.",
        docsUrl:
            "https://docs.scrapecreators.com/v1/facebook/marketplace/location/search",
        categories: ["facebook"],
    },
    request: {
        method: "GET",
        path: "/v1/facebook/marketplace/location/search",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
