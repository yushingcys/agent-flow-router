// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Email Verification - Allegrow",
        summary:
            "Validate an email address and return its deliverability verdict and mailbox signals.",
        description:
            "Validate an email address and return its deliverability verdict and mailbox signals.",
        docsUrl: "https://getanyapi.com/api/email-verification/allegrow",
        categories: ["data-validation"],
    },
    endpoint: "/email_verification.allegrow",
    request: { method: "POST", path: "/v1/run/email_verification.allegrow" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0144 },
            label: "request",
        },
    },
});
