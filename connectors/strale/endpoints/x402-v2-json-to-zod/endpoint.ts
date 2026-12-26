import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `json-to-zod`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "JSON to Zod",
        summary:
            "Turn JSON into Zod validation schemas, with refined checks for emails, URLs, UUIDs and dates.",
        description:
            "Turn JSON into Zod validation schemas, with refined checks for emails, URLs, UUIDs and dates. Source: Algorithmic (JSON to Zod schema generation, no external data).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/json-to-zod",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "json-to-zod",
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
