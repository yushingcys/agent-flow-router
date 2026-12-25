// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Enrichment - People Data Labs",
        summary:
            "Enrich one company into firmographics, funding history, NAICS and SIC classification, and People Data Labs' headcount growth, tenure and churn series from a domain or a company name.",
        description:
            "Enrich one company into firmographics, funding history, NAICS and SIC classification, and People Data Labs' headcount growth, tenure and churn series from a domain or a company name.",
        docsUrl: "https://getanyapi.com/api/company-enrichment/peopledatalabs",
        categories: ["company-enrichment"],
        notes: ["Send at least one of: domain, name."],
    },
    endpoint: "/company_enrichment.peopledatalabs",
    request: {
        method: "POST",
        path: "/v1/run/company_enrichment.peopledatalabs",
    },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.12 },
            label: "request",
        },
    },
});
