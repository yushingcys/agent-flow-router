import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `tool-call-validate`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Tool Call Validation",
        summary:
            "Check supported schema rules for a tool call and repair common type mismatches. Returns validation errors and corrected input.",
        description:
            "Check supported schema rules for a tool call and repair common type mismatches. Returns validation errors and corrected input. Source: Algorithmic (tool call schema validation, no external data).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/tool-call-validate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "tool-call-validate",
                inputs: data.input.body ?? {},
                max_price_cents: 5,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.05 },
        },
    },
});
