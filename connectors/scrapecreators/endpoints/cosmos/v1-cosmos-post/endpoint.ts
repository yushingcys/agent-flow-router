// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Cosmos: Post",
        summary:
            "Get a public Cosmos post with media URLs, captions, source links, and save count.",
        description:
            "Get a public Cosmos post with media URLs, captions, source links, and save count. Uses public Cosmos data. Private or login-restricted content is not available. Costs 1 credit per successful request, including native empty results. Scraper failures are not charged.",
        docsUrl: "https://docs.scrapecreators.com/v1/cosmos/post",
        categories: ["cosmos"],
    },
    request: { method: "GET", path: "/v1/cosmos/post" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
