import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/vendor-risk-assess/execute, EUR 1.80. */
export default defineEndpoint({
    meta: {
        displayName: "Vendor Risk Assessment",
        summary:
            "SEC data, sanctions screening, domain security - answers 'should we do business with this company?' in one call.",
        description:
            "SEC data, sanctions screening, domain security - answers 'should we do business with this company?' in one call. Bundles: us-company-data, sanctions-check, whois-lookup, dns-lookup, ssl-check, domain-reputation, header-security-check.",
        categories: ["compliance"],
    },
    endpoint: "/x402/v2/solutions/vendor-risk-assess",
    request: {
        method: "POST",
        path: "/v1/solutions/vendor-risk-assess/execute",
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
