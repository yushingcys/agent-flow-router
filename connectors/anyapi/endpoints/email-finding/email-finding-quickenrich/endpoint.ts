// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Email Finding - QuickEnrich",
        summary:
            "Find a person's work email from their name and company domain, or from a LinkedIn profile URL.",
        description:
            "Find a person's work email from their name and company domain, or from a LinkedIn profile URL. Coverage is strongest for small and local businesses and thin for large technology employers.",
        docsUrl: "https://getanyapi.com/api/email-finding/quickenrich",
        categories: ["people-enrichment"],
        notes: [
            "Send at least one of: linkedinUrl, companyDomain + firstName + lastName.",
        ],
    },
    endpoint: "/email_finding.quickenrich",
    request: { method: "POST", path: "/v1/run/email_finding.quickenrich" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0072 },
            label: "request",
        },
    },
});
