import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `json-to-typescript`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "JSON to TypeScript",
        summary:
            "Turn JSON into TypeScript interfaces. Handles nested objects, arrays and optional fields, and spots date strings and UUIDs.",
        description:
            "Turn JSON into TypeScript interfaces. Handles nested objects, arrays and optional fields, and spots date strings and UUIDs. Source: Algorithmic (JSON to TypeScript type generation, no external data).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/json-to-typescript",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "json-to-typescript",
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
