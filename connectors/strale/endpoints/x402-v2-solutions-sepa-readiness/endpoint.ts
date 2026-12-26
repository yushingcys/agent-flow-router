import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/sepa-readiness/execute, EUR 0.30. */
export default defineEndpoint({
    meta: {
        displayName: "SEPA Payment Readiness",
        summary:
            "Everything your agent needs before initiating a SEPA transfer: IBAN validation, bank identification, VAT verification, and current exchange rate.",
        description:
            "Everything your agent needs before initiating a SEPA transfer: IBAN validation, bank identification, VAT verification, and current exchange rate. Bundles: iban-validate, vat-validate, exchange-rate.",
        categories: ["data-validation"],
    },
    endpoint: "/x402/v2/solutions/sepa-readiness",
    request: { method: "POST", path: "/v1/solutions/sepa-readiness/execute" },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 30 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.3 },
        },
    },
});
