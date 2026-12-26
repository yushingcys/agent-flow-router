// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { durablePoll, durableStart } from "../../../schema/durable.ts";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Email Verification - BounceBan",
        summary: "Verify an email address, including catch-all handling.",
        description:
            "Verify an email address, including catch-all handling. Completion uses the durable Request lifecycle; a negative verdict is a successful result.",
        docsUrl: "https://getanyapi.com/api/email-verification/bounceban",
        categories: ["data-validation"],
    },
    endpoint: "/email_verification.bounceban",
    request: { method: "POST", path: "/v1/run/email_verification.bounceban" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    timeouts: { runMs: 1_800_000, pollMs: 5_000 },
    lifecycle: { start: durableStart, poll: durablePoll },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0072 },
            label: "request",
        },
    },
});
