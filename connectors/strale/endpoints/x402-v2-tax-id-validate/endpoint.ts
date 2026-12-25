import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `tax-id-validate`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "Tax ID Validation",
        summary:
            "Check tax identification number formats for supported countries. Returns pattern results and normalised input without checking registration or check digits.",
        description:
            "Check tax identification number formats for supported countries. Returns pattern results and normalised input without checking registration or check digits. Source: Strale tax ID validator (EU VAT format rules + national TIN standards).",
        categories: ["data-validation"],
    },
    endpoint: "/x402/v2/tax-id-validate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "tax-id-validate",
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
