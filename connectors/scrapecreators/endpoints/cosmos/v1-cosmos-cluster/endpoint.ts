// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Cosmos: Collection",
        summary:
            "Get a public Cosmos collection with its owner, description, cover, counts, and public subcollections.",
        description:
            "Get a public Cosmos collection with its owner, description, cover, counts, and public subcollections. Uses public Cosmos data. Private or login-restricted content is not available. Costs 1 credit per successful request, including native empty results. Scraper failures are not charged.",
        docsUrl: "https://docs.scrapecreators.com/v1/cosmos/cluster",
        categories: ["cosmos"],
    },
    request: { method: "GET", path: "/v1/cosmos/cluster" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
