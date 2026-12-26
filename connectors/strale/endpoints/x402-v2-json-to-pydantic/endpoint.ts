import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `json-to-pydantic`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "JSON to Pydantic",
        summary:
            "Turn JSON into Python Pydantic models, with nested objects, arrays and optional fields.",
        description:
            "Turn JSON into Python Pydantic models, with nested objects, arrays and optional fields. Source: Algorithmic (JSON to Pydantic model generation, no external data).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/json-to-pydantic",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "json-to-pydantic",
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
