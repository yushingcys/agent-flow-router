import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/invoice-verify-fr/execute, EUR 2.50. */
export default defineEndpoint({
    meta: {
        displayName: "Invoice Verify - France",
        summary:
            "Fraud detection for invoices from French companies. Verifies the invoicing company exists, validates payment details (IBAN, BIC, VAT), screens for sanctions and adverse media, analyzes sender domain trustworthiness, and produces a plain-language fraud assessment.",
        description:
            "Fraud detection for invoices from French companies. Verifies the invoicing company exists, validates payment details (IBAN, BIC, VAT), screens for sanctions and adverse media, analyzes sender domain trustworthiness, and produces a plain-language fraud assessment. Bundles: french-company-data, vat-validate, vat-format-validate, iban-validate, bank-bic-lookup, sanctions-check, adverse-media-check, invoice-validate, fr-bodacc-lookup, domain-reputation, whois-lookup, email-validate, dns-lookup, redirect-trace, risk-narrative-generate.",
        categories: ["compliance", "company-enrichment"],
    },
    endpoint: "/x402/v2/solutions/invoice-verify-fr",
    request: {
        method: "POST",
        path: "/v1/solutions/invoice-verify-fr/execute",
    },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 250 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 2.5 },
        },
    },
});
