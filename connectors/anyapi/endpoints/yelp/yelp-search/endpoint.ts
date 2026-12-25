// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Yelp Search",
        summary:
            "Search Yelp for businesses by keyword and location: up to 20 listings with ratings, categories, and core business info per request.",
        description:
            "Search Yelp for businesses by keyword and location: up to 20 listings with ratings, categories, and core business info per request.",
        docsUrl: "https://getanyapi.com/api/yelp/search",
        categories: ["maps"],
    },
    endpoint: "/yelp.search",
    request: { method: "POST", path: "/v1/run/yelp.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0009 },
            label: "request",
        },
    },
});
