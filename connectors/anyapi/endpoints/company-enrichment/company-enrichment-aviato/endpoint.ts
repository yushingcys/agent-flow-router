// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Enrichment - Aviato",
        summary:
            "Enrich one company into firmographics, funding, revenue estimate, headcount history, web traffic, social following, offices, technologies and open jobs from a domain, a LinkedIn company URL, or an ...",
        description:
            "Enrich one company into firmographics, funding, revenue estimate, headcount history, web traffic, social following, offices, technologies and open jobs from a domain, a LinkedIn company URL, or an Aviato company id.",
        docsUrl: "https://getanyapi.com/api/company-enrichment/aviato",
        categories: ["company-enrichment"],
        notes: ["Send at least one of: domain, linkedinUrl, companyId."],
    },
    endpoint: "/company_enrichment.aviato",
    request: { method: "POST", path: "/v1/run/company_enrichment.aviato" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.18 },
            label: "request",
        },
    },
});
