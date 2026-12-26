import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `test-case-generate`, EUR 0.15. */
export default defineEndpoint({
    meta: {
        displayName: "Test Case Generator",
        summary:
            "Write test cases from a function's description or signature: the happy path, edge cases, boundaries and errors.",
        description:
            "Write test cases from a function's description or signature: the happy path, edge cases, boundaries and errors. Source: Claude API (test case generation).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/test-case-generate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "test-case-generate",
                inputs: data.input.body ?? {},
                max_price_cents: 15,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.15 },
        },
    },
});
