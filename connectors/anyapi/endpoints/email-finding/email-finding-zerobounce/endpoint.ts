// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Email Finding - ZeroBounce",
        summary:
            "Find a person's work email at a company domain from their name, with ZeroBounce's confidence in the guess.",
        description:
            "Find a person's work email at a company domain from their name, with ZeroBounce's confidence in the guess.",
        docsUrl: "https://getanyapi.com/api/email-finding/zerobounce",
        categories: ["people-enrichment"],
    },
    endpoint: "/email_finding.zerobounce",
    request: { method: "POST", path: "/v1/run/email_finding.zerobounce" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.6552 },
            label: "request",
        },
    },
});
