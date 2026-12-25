// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Email Finding - Hunter Email Count",
        summary:
            "Count how many contacts a company domain has, split by personal and generic mailboxes and broken down by department and seniority.",
        description:
            "Count how many contacts a company domain has, split by personal and generic mailboxes and broken down by department and seniority. Scope a domain cheaply before paying per contact.",
        docsUrl: "https://getanyapi.com/api/email-finding/hunter-count",
        categories: ["people-enrichment"],
    },
    endpoint: "/email_finding.hunter_count",
    request: { method: "POST", path: "/v1/run/email_finding.hunter_count" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
            label: "request",
        },
    },
});
