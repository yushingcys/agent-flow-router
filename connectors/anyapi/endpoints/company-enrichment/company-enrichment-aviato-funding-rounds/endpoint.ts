// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Funding Rounds - Aviato",
        summary:
            "List one company's funding rounds with stage, date, amount raised, valuation where known, and the firms and individuals that led or joined each round, from a domain, a LinkedIn company URL, or an A...",
        description:
            "List one company's funding rounds with stage, date, amount raised, valuation where known, and the firms and individuals that led or joined each round, from a domain, a LinkedIn company URL, or an Aviato company id.",
        docsUrl:
            "https://getanyapi.com/api/company-enrichment/aviato-funding-rounds",
        categories: ["funding-data"],
        notes: ["Send at least one of: domain, linkedinUrl, companyId."],
    },
    endpoint: "/company_enrichment.aviato_funding_rounds",
    request: {
        method: "POST",
        path: "/v1/run/company_enrichment.aviato_funding_rounds",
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
