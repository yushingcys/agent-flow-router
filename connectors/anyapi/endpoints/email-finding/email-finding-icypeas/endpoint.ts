// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { durablePoll, durableStart } from "../../../schema/durable.ts";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Email Finding - Icypeas",
        summary:
            "Find a professional email from a person and company through the durable Request lifecycle.",
        description:
            "Find a professional email from a person and company through the durable Request lifecycle.",
        docsUrl: "https://getanyapi.com/api/email-finding/icypeas",
        categories: ["people-enrichment"],
        notes: ["Send at least one of: firstname, lastname."],
    },
    endpoint: "/email_finding.icypeas",
    request: { method: "POST", path: "/v1/run/email_finding.icypeas" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    timeouts: { runMs: 1_800_000, pollMs: 5_000 },
    lifecycle: { start: durableStart, poll: durablePoll },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0168 },
            label: "request",
        },
    },
});
