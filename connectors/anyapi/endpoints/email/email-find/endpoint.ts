// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Email Finder",
        summary:
            "Find a person's work email address from their name and company domain.",
        description:
            "Find a person's work email address from their name and company domain.",
        docsUrl: "https://getanyapi.com/api/email/find",
        categories: ["people-enrichment"],
    },
    endpoint: "/email.find",
    request: { method: "POST", path: "/v1/run/email.find" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0154 },
            label: "request",
        },
    },
});
