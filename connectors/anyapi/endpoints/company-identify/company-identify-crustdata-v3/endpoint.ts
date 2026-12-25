// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Identify - Crustdata v3",
        summary:
            "Resolve one company from its domain, LinkedIn company page, Crustdata company id, or name to its Crustdata id, primary domain, LinkedIn page, and basic profile.",
        description:
            "Resolve one company from its domain, LinkedIn company page, Crustdata company id, or name to its Crustdata id, primary domain, LinkedIn page, and basic profile. Identify a company cheaply before paying to enrich it.",
        docsUrl: "https://getanyapi.com/api/company-identify/crustdata-v3",
        categories: ["company-enrichment"],
        notes: [
            "Send exactly one of: companyDomain, companyLinkedinUrl, companyId, companyName.",
        ],
    },
    endpoint: "/company_identify.crustdata_v3",
    request: { method: "POST", path: "/v1/run/company_identify.crustdata_v3" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
            label: "request",
        },
    },
});
