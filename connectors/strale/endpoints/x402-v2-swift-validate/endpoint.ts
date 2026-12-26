import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `swift-validate`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "SWIFT/BIC Validation",
        summary:
            "Check a SWIFT/BIC code's format, length and country, and split out the bank code, location and branch.",
        description:
            "Check a SWIFT/BIC code's format, length and country, and split out the bank code, location and branch. Source: Algorithmic validation (ISO 9362 SWIFT/BIC format rules).",
        categories: ["data-validation"],
    },
    endpoint: "/x402/v2/swift-validate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "swift-validate",
                inputs: data.input.body ?? {},
                max_price_cents: 3,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.03 },
        },
    },
});
