import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/customer-risk-screen/execute, EUR 1.00. */
export default defineEndpoint({
    meta: {
        displayName: "Customer Risk Screen",
        summary:
            "AML screening for customer onboarding: sanctions check, PEP screening, and adverse media analysis in one call. The essential compliance screen for every new customer.",
        description:
            "AML screening for customer onboarding: sanctions check, PEP screening, and adverse media analysis in one call. The essential compliance screen for every new customer. Bundles: sanctions-check, pep-check, adverse-media-check.",
        categories: ["compliance"],
    },
    endpoint: "/x402/v2/solutions/customer-risk-screen",
    request: {
        method: "POST",
        path: "/v1/solutions/customer-risk-screen/execute",
    },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 100 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 1 },
        },
    },
});
