import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/crypto-counterparty-kyb/execute, EUR 1.80. */
export default defineEndpoint({
    meta: {
        displayName: "Crypto Counterparty KYB",
        summary:
            "Know Your Business for crypto counterparties. Verify the legal entity exists, check sanctions lists, validate their web presence, and assess domain trust. The compliance layer agents need before transacting with a new counterparty.",
        description:
            "Know Your Business for crypto counterparties. Verify the legal entity exists, check sanctions lists, validate their web presence, and assess domain trust. The compliance layer agents need before transacting with a new counterparty. Bundles: sanctions-check, domain-reputation, ssl-check, whois-lookup, email-deliverability-check.",
        categories: ["compliance", "company-enrichment"],
    },
    endpoint: "/x402/v2/solutions/crypto-counterparty-kyb",
    request: {
        method: "POST",
        path: "/v1/solutions/crypto-counterparty-kyb/execute",
    },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 180 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 1.8 },
        },
    },
});
