import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/domain-trust/execute, EUR 0.40. */
export default defineEndpoint({
    meta: {
        displayName: "Domain Trust Check",
        summary:
            "Given a domain, answer 'is this domain trustworthy?' - registration age, DNS, SSL, reputation score, and HTTP security headers.",
        description:
            "Given a domain, answer 'is this domain trustworthy?' - registration age, DNS, SSL, reputation score, and HTTP security headers. Bundles: whois-lookup, dns-lookup, ssl-check, domain-reputation, header-security-check.",
        categories: ["domain-intelligence"],
    },
    endpoint: "/x402/v2/solutions/domain-trust",
    request: { method: "POST", path: "/v1/solutions/domain-trust/execute" },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 40 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.4 },
        },
    },
});
