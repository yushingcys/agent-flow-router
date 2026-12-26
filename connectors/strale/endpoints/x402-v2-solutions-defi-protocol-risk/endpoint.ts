import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/defi-protocol-risk/execute, EUR 0.24. */
export default defineEndpoint({
    meta: {
        displayName: "DeFi Protocol Risk Check",
        summary:
            "Evaluates a DeFi protocol's infrastructure security before interaction. Checks SSL certificate health, HTTP security headers, DNS configuration, domain reputation, and technology surface area. Answers \"is this protocol's infrastructure secure?\"",
        description:
            "Evaluates a DeFi protocol's infrastructure security before interaction. Checks SSL certificate health, HTTP security headers, DNS configuration, domain reputation, and technology surface area. Answers \"is this protocol's infrastructure secure?\" Bundles: ssl-check, header-security-check, dns-lookup, domain-reputation, tech-stack-detect.",
        categories: ["defi"],
    },
    endpoint: "/x402/v2/solutions/defi-protocol-risk",
    request: {
        method: "POST",
        path: "/v1/solutions/defi-protocol-risk/execute",
    },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 24 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.24 },
        },
    },
});
