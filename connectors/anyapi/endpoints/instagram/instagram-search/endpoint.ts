// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Search",
        summary:
            "Search Instagram for users, hashtags, or places by keyword and get matching results with names, counts, and links.",
        description:
            "Search Instagram for users, hashtags, or places by keyword and get matching results with names, counts, and links.",
        docsUrl: "https://getanyapi.com/api/instagram/search",
        categories: ["instagram"],
    },
    endpoint: "/instagram.search",
    request: { method: "POST", path: "/v1/run/instagram.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0036 },
            label: "request",
        },
    },
});
