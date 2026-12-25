import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/defi-risk-check/execute, EUR 1.50. */
export default defineEndpoint({
    meta: {
        displayName: "DeFi Protocol Risk Check",
        summary:
            "Before your agent deposits funds into a DeFi protocol, verify the team isn't sanctioned, the domain is legitimate, and the SSL certificate is valid. The off-chain risk layer for on-chain DeFi.",
        description:
            "Before your agent deposits funds into a DeFi protocol, verify the team isn't sanctioned, the domain is legitimate, and the SSL certificate is valid. The off-chain risk layer for on-chain DeFi. Bundles: ssl-check, domain-reputation, sanctions-check, whois-lookup.",
        categories: ["defi"],
    },
    endpoint: "/x402/v2/solutions/defi-risk-check",
    request: { method: "POST", path: "/v1/solutions/defi-risk-check/execute" },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 150 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 1.5 },
        },
    },
});
