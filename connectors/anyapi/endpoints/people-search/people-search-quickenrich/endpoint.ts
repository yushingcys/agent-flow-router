// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI People Search - QuickEnrich",
        summary:
            "Build a prospect list by title, industry, headcount, revenue, or location, and see which people have a work email or phone on file before you pay to reveal one.",
        description:
            "Build a prospect list by title, industry, headcount, revenue, or location, and see which people have a work email or phone on file before you pay to reveal one. Contact values themselves are masked here; use Person Enrichment or the QuickEnrich company contacts search to resolve them.",
        docsUrl: "https://getanyapi.com/api/people-search/quickenrich",
        categories: ["people-enrichment"],
        notes: [
            "Send at least one of: title, companyName, companyDomain, industry, employeeCount, revenue, services, city, locality, country, linkedinBio, hasEmail, hasPhone.",
        ],
    },
    endpoint: "/people_search.quickenrich",
    request: { method: "POST", path: "/v1/run/people_search.quickenrich" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0005 },
            label: "request",
        },
    },
});
