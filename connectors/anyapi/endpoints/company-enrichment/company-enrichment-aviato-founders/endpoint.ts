// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Founders - Aviato",
        summary:
            "List the founders of one company with their LinkedIn, X (Twitter) and Crunchbase profiles and an Aviato person id for Person Enrichment - Aviato, from a domain, a LinkedIn company URL, or an Aviato...",
        description:
            "List the founders of one company with their LinkedIn, X (Twitter) and Crunchbase profiles and an Aviato person id for Person Enrichment - Aviato, from a domain, a LinkedIn company URL, or an Aviato company id.",
        docsUrl: "https://getanyapi.com/api/company-enrichment/aviato-founders",
        categories: ["company-enrichment"],
        notes: ["Send at least one of: domain, linkedinUrl, companyId."],
    },
    endpoint: "/company_enrichment.aviato_founders",
    request: {
        method: "POST",
        path: "/v1/run/company_enrichment.aviato_founders",
    },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.012 },
            label: "request",
        },
    },
});
