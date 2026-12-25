// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Web Traffic - Aviato",
        summary:
            "Get one company's estimated monthly website visits, visit growth, traffic sources, top visitor countries and monthly visit history from a domain, a LinkedIn company URL, or an Aviato company id.",
        description:
            "Get one company's estimated monthly website visits, visit growth, traffic sources, top visitor countries and monthly visit history from a domain, a LinkedIn company URL, or an Aviato company id.",
        docsUrl:
            "https://getanyapi.com/api/company-enrichment/aviato-web-traffic",
        categories: ["web-traffic"],
        notes: ["Send at least one of: domain, linkedinUrl, companyId."],
    },
    endpoint: "/company_enrichment.aviato_web_traffic",
    request: {
        method: "POST",
        path: "/v1/run/company_enrichment.aviato_web_traffic",
    },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.036 },
            label: "request",
        },
    },
});
