// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Email Verifier",
        summary:
            "Verify an email address: check whether it can receive mail, with a good, risky, or bad verdict plus catch-all, disposable, and role signals.",
        description:
            "Verify an email address: check whether it can receive mail, with a good, risky, or bad verdict plus catch-all, disposable, and role signals.",
        docsUrl: "https://getanyapi.com/api/email/verify",
        categories: ["people-enrichment"],
    },
    endpoint: "/email.verify",
    request: { method: "POST", path: "/v1/run/email.verify" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0066 },
            label: "request",
        },
    },
});
