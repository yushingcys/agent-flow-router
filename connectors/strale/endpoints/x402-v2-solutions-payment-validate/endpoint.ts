import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/payment-validate/execute, EUR 0.25. */
export default defineEndpoint({
    meta: {
        displayName: "B2B Payment Validation",
        summary:
            "Verify bank details and tax IDs before your agent processes a payment. IBAN validation, bank identification, and counterparty VAT check.",
        description:
            "Verify bank details and tax IDs before your agent processes a payment. IBAN validation, bank identification, and counterparty VAT check. Bundles: iban-validate, vat-validate.",
        categories: ["data-validation"],
    },
    endpoint: "/x402/v2/solutions/payment-validate",
    request: { method: "POST", path: "/v1/solutions/payment-validate/execute" },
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
