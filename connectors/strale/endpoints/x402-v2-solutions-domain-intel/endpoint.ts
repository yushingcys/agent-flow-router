import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/domain-intel/execute, EUR 0.35. */
export default defineEndpoint({
    meta: {
        displayName: "Domain Intelligence",
        summary:
            "Everything your agent needs to evaluate a domain: registration details, DNS setup, SSL health, and reputation score.",
        description:
            "Everything your agent needs to evaluate a domain: registration details, DNS setup, SSL health, and reputation score. Bundles: whois-lookup, dns-lookup, ssl-check, domain-reputation.",
        categories: ["domain-intelligence"],
    },
    endpoint: "/x402/v2/solutions/domain-intel",
    request: { method: "POST", path: "/v1/solutions/domain-intel/execute" },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 35 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.35 },
        },
    },
});
