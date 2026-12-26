import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `llm-output-validate`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "LLM Output Validation",
        summary:
            "Parse AI output as JSON, repair common syntax mistakes and check supported schema rules. Returns parsed output and validation errors.",
        description:
            "Parse AI output as JSON, repair common syntax mistakes and check supported schema rules. Returns parsed output and validation errors. Source: Algorithmic (LLM output schema validation, no external data).",
        categories: ["developer-tools"],
        notes: ["Provide at least one of: `llm_output`, `output`, `task`."],
    },
    endpoint: "/x402/v2/llm-output-validate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "llm-output-validate",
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
