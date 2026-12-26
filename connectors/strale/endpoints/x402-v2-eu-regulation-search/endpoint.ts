import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `eu-regulation-search`, EUR 0.30. */
export default defineEndpoint({
    meta: {
        displayName: "EU Regulation Search",
        summary:
            "Search EU regulations, directives and decisions by topic, from the Publications Office: titles, CELEX numbers, dates, whether in force, and EUR-Lex links.",
        description:
            "Search EU regulations, directives and decisions by topic, from the Publications Office: titles, CELEX numbers, dates, whether in force, and EUR-Lex links. Source: EU Publications Office CELLAR (SPARQL).",
        categories: ["legal-research"],
    },
    endpoint: "/x402/v2/eu-regulation-search",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "eu-regulation-search",
                inputs: data.input.body ?? {},
                max_price_cents: 30,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.3 },
        },
    },
});
