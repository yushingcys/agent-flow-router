import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/invoice-process/execute, EUR 0.83. */
export default defineEndpoint({
    meta: {
        displayName: "Invoice Processing Pipeline",
        summary:
            "End-to-end invoice verification: extract structured data from the invoice, validate the vendor's VAT number, verify the payment IBAN, and convert currency if needed. Returns everything an AP automation agent needs.",
        description:
            "End-to-end invoice verification: extract structured data from the invoice, validate the vendor's VAT number, verify the payment IBAN, and convert currency if needed. Returns everything an AP automation agent needs. Bundles: invoice-extract, vat-validate, iban-validate, currency-convert.",
        categories: ["text-processing"],
    },
    endpoint: "/x402/v2/solutions/invoice-process",
    request: { method: "POST", path: "/v1/solutions/invoice-process/execute" },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 83 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.83 },
        },
    },
});
