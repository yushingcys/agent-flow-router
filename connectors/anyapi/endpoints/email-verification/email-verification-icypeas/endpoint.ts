// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Email Verification - Icypeas",
        summary: "Verify an email address.",
        description:
            "Verify an email address. A valid negative verdict is a successful, billable result.",
        docsUrl: "https://getanyapi.com/api/email-verification/icypeas",
        categories: ["data-validation"],
    },
    endpoint: "/email_verification.icypeas",
    request: { method: "POST", path: "/v1/run/email_verification.icypeas" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0024 },
            label: "request",
        },
    },
});
