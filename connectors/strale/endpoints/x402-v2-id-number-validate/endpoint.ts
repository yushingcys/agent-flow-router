import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `id-number-validate`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "ID Number Validation",
        summary:
            "Check national ID formats and available checksums for seven supported countries. Returns validation details without confirming identity.",
        description:
            "Check national ID formats and available checksums for seven supported countries. Returns validation details without confirming identity. Source: Strale ID validator (algorithmic checksum verification).",
        categories: ["data-validation"],
    },
    endpoint: "/x402/v2/id-number-validate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "id-number-validate",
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
