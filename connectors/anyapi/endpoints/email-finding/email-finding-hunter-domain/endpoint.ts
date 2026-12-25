// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Email Finding - Hunter Domain Search",
        summary:
            "Find named contacts and their work email addresses at a company domain, filtered by job title, seniority or department.",
        description:
            "Find named contacts and their work email addresses at a company domain, filtered by job title, seniority or department. Priced per returned contact, so limit is the cost control.",
        docsUrl: "https://getanyapi.com/api/email-finding/hunter-domain",
        categories: ["people-enrichment"],
    },
    endpoint: "/email_finding.hunter_domain",
    request: { method: "POST", path: "/v1/run/email_finding.hunter_domain" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.025 },
            label: "request",
        },
    },
});
