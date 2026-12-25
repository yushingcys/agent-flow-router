import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `vat-format-validate`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "VAT Number Format Check",
        summary:
            "Check European VAT number formats against country patterns. Returns the country and format result without checking registration or check digits.",
        description:
            "Check European VAT number formats against country patterns. Returns the country and format result without checking registration or check digits. Source: Algorithmic validation (EU VAT number format rules per country).",
        categories: ["data-validation"],
    },
    endpoint: "/x402/v2/vat-format-validate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "vat-format-validate",
                inputs: data.input.body ?? {},
                max_price_cents: 2,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
