import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `sql-optimize`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "SQL Optimiser",
        summary:
            "Analyse a SQL query for performance. Returns a rewritten query, index suggestions and what each change improves.",
        description:
            "Analyse a SQL query for performance. Returns a rewritten query, index suggestions and what each change improves. Source: Claude API (SQL query optimization).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/sql-optimize",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "sql-optimize",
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
