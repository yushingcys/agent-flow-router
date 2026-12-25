// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Google Shopping Search",
        summary:
            "Search Google Shopping by keyword and get up to 10 product offers (title, price, store, rating, and link), localized by country and language.",
        description:
            "Search Google Shopping by keyword and get up to 10 product offers (title, price, store, rating, and link), localized by country and language.",
        docsUrl: "https://getanyapi.com/api/google-shopping/search",
        categories: ["google-shopping"],
    },
    endpoint: "/google_shopping.search",
    request: { method: "POST", path: "/v1/run/google_shopping.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00045 },
            label: "request",
        },
    },
});
