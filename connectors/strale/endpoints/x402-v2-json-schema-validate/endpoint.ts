import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `json-schema-validate`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "JSON Schema Validation",
        summary:
            "Validate JSON against a JSON Schema and get each error with its path and message.",
        description:
            "Validate JSON against a JSON Schema and get each error with its path and message. Source: Algorithmic (JSON Schema Draft-07 validation, no external data).",
        categories: ["data-validation"],
    },
    endpoint: "/x402/v2/json-schema-validate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "json-schema-validate",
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
