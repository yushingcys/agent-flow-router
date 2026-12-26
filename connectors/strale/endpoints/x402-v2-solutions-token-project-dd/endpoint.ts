import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/token-project-dd/execute, EUR 0.62. */
export default defineEndpoint({
    meta: {
        displayName: "Token Project Due Diligence",
        summary:
            'Evaluates a token project\'s legitimacy before investment or integration. Checks domain infrastructure, security posture, sanctions status, and technology stack. The answer to "is this token project real?"',
        description:
            'Evaluates a token project\'s legitimacy before investment or integration. Checks domain infrastructure, security posture, sanctions status, and technology stack. The answer to "is this token project real?" Bundles: whois-lookup, ssl-check, dns-lookup, domain-reputation, header-security-check, sanctions-check, tech-stack-detect.',
        categories: ["compliance"],
    },
    endpoint: "/x402/v2/solutions/token-project-dd",
    request: { method: "POST", path: "/v1/solutions/token-project-dd/execute" },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 62 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.62 },
        },
    },
});
