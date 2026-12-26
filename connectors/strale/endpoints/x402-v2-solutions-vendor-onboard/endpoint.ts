import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/vendor-onboard/execute, EUR 1.50. */
export default defineEndpoint({
    meta: {
        displayName: "Vendor Onboarding Check",
        summary:
            "Everything a procurement agent needs to onboard a new Swedish vendor: company verification, VAT validation, bank account verification, sanctions screening, and address validation. One call replaces a 45-minute manual check.",
        description:
            "Everything a procurement agent needs to onboard a new Swedish vendor: company verification, VAT validation, bank account verification, sanctions screening, and address validation. One call replaces a 45-minute manual check. Bundles: swedish-company-data, vat-validate, iban-validate, sanctions-check, address-validate.",
        categories: ["compliance", "company-enrichment"],
    },
    endpoint: "/x402/v2/solutions/vendor-onboard",
    request: { method: "POST", path: "/v1/solutions/vendor-onboard/execute" },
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
