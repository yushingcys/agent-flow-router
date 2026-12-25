import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `schema-migration-generate`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Schema Migration Generator",
        summary:
            "Generate database migration code from a current and a desired schema. Supports Drizzle, Prisma, Knex and plain SQL.",
        description:
            "Generate database migration code from a current and a desired schema. Supports Drizzle, Prisma, Knex and plain SQL. Source: Claude API (database schema migration generation).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/schema-migration-generate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "schema-migration-generate",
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
