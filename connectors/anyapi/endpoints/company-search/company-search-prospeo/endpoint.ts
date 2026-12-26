// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Search - Prospeo",
        summary:
            "Build an account list from Prospeo by industry, headcount, revenue, location, technology, funding and hiring activity.",
        description:
            "Build an account list from Prospeo by industry, headcount, revenue, location, technology, funding and hiring activity. One flat price per page of 25.",
        docsUrl: "https://getanyapi.com/api/company-search/prospeo",
        categories: ["company-enrichment"],
        notes: ["Send at least one filter."],
    },
    endpoint: "/company_search.prospeo",
    request: { method: "POST", path: "/v1/run/company_search.prospeo" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.066 },
            label: "request",
        },
    },
});
