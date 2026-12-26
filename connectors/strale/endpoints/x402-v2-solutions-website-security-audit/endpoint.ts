import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/website-security-audit/execute, EUR 0.20. */
export default defineEndpoint({
    meta: {
        displayName: "Website Security Audit",
        summary:
            "Is this website secure? SSL, HTTP headers, DNS, and tech stack - the security audit your agent runs before trusting any URL.",
        description:
            "Is this website secure? SSL, HTTP headers, DNS, and tech stack - the security audit your agent runs before trusting any URL. Bundles: ssl-check, header-security-check, dns-lookup, tech-stack-detect.",
        categories: ["domain-intelligence"],
    },
    endpoint: "/x402/v2/solutions/website-security-audit",
    request: {
        method: "POST",
        path: "/v1/solutions/website-security-audit/execute",
    },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 20 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.2 },
        },
    },
});
