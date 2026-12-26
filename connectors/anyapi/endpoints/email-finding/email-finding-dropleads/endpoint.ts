// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Email Finding - DropLeads",
        summary:
            "Find a professional email from a person's name and company domain or company name.",
        description:
            "Find a professional email from a person's name and company domain or company name.",
        docsUrl: "https://getanyapi.com/api/email-finding/dropleads",
        categories: ["people-enrichment"],
    },
    endpoint: "/email_finding.dropleads",
    request: { method: "POST", path: "/v1/run/email_finding.dropleads" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0312 },
            label: "request",
        },
    },
});
