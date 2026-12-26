// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Email Pattern - ZeroBounce",
        summary:
            "Read the email address format a company domain uses, with every alternative format ZeroBounce has seen and how confident it is in each.",
        description:
            "Read the email address format a company domain uses, with every alternative format ZeroBounce has seen and how confident it is in each. Use it to build addresses for a whole account at once.",
        docsUrl: "https://getanyapi.com/api/email-finding/zerobounce-domain",
        categories: ["people-enrichment"],
    },
    endpoint: "/email_finding.zerobounce_domain",
    request: {
        method: "POST",
        path: "/v1/run/email_finding.zerobounce_domain",
    },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.6552 },
            label: "request",
        },
    },
});
