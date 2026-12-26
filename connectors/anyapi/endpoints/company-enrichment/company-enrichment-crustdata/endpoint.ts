// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Enrichment - Crustdata",
        summary:
            "Enrich a company by domain, name, LinkedIn URL, or Crustdata identifier.",
        description:
            "Enrich a company by domain, name, LinkedIn URL, or Crustdata identifier.",
        docsUrl: "https://getanyapi.com/api/company-enrichment/crustdata",
        categories: ["company-enrichment"],
        notes: [
            "Send at least one of: companyDomain, companyName, companyLinkedinUrl, companyId.",
        ],
    },
    endpoint: "/company_enrichment.crustdata",
    request: { method: "POST", path: "/v1/run/company_enrichment.crustdata" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.096 },
            label: "request",
        },
    },
});
