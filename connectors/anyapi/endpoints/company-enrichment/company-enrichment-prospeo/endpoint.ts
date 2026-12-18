// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Enrichment - Prospeo",
        summary:
            "Enrich one company into firmographics, funding history, technology stack, open roles and headquarters contact details from a website, a company name, or a LinkedIn page.",
        description:
            "Enrich one company into firmographics, funding history, technology stack, open roles and headquarters contact details from a website, a company name, or a LinkedIn page.",
        docsUrl: "https://getanyapi.com/api/company-enrichment/prospeo",
        categories: ["company-enrichment"],
        notes: [
            "Send at least one of: companyWebsite, companyName, companyId, companyLinkedinUrl.",
        ],
    },
    endpoint: "/company_enrichment.prospeo",
    request: { method: "POST", path: "/v1/run/company_enrichment.prospeo" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.066 },
            label: "request",
        },
    },
});
