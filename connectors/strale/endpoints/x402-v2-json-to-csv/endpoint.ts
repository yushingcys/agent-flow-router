import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `json-to-csv`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "JSON to CSV",
        summary:
            "Turn a JSON array of objects into CSV, with the delimiter you choose.",
        description:
            "Turn a JSON array of objects into CSV, with the delimiter you choose. Source: Algorithmic (format conversion, no external data).",
        categories: ["data-processing"],
    },
    endpoint: "/x402/v2/json-to-csv",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "json-to-csv",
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
