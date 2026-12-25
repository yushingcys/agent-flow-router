// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Financials - Aviato",
        summary:
            "Get one company's financing and ownership status, latest deal, total funding, investor and acquisition counts, revenue estimate and every funding round from a domain, a LinkedIn company URL, or an ...",
        description:
            "Get one company's financing and ownership status, latest deal, total funding, investor and acquisition counts, revenue estimate and every funding round from a domain, a LinkedIn company URL, or an Aviato company id.",
        docsUrl:
            "https://getanyapi.com/api/company-enrichment/aviato-financials",
        categories: ["funding-data"],
        notes: ["Send at least one of: domain, linkedinUrl, companyId."],
    },
    endpoint: "/company_enrichment.aviato_financials",
    request: {
        method: "POST",
        path: "/v1/run/company_enrichment.aviato_financials",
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
