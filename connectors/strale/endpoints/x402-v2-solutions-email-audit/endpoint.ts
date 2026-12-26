import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/email-audit/execute, EUR 0.25. */
export default defineEndpoint({
    meta: {
        displayName: "Email Deliverability Audit",
        summary:
            "Will emails to this domain actually arrive? SPF, DKIM, DMARC, MX records, SSL, and whether one public blocklist (SpamCop) lists the website's address.",
        description:
            "Will emails to this domain actually arrive? SPF, DKIM, DMARC, MX records, SSL, and whether one public blocklist (SpamCop) lists the website's address. Bundles: email-deliverability-check, dns-lookup, ssl-check.",
        categories: ["domain-intelligence"],
    },
    endpoint: "/x402/v2/solutions/email-audit",
    request: { method: "POST", path: "/v1/solutions/email-audit/execute" },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 25 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.25 },
        },
    },
});
