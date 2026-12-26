import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `us-company-data-cobalt`, EUR 2.50. */
export default defineEndpoint({
    meta: {
        displayName: "US Company Data (Cobalt)",
        summary:
            "Look up a US company in one state's Secretary of State records by ID or name. A no-match or ambiguous answer is a completed search and is charged.",
        description:
            "Look up a US company in one state's Secretary of State records by ID or name. A no-match or ambiguous answer is a completed search and is charged. Source: Cobalt Intelligence (50-state SoS live).",
        categories: ["company-enrichment"],
    },
    endpoint: "/x402/v2/us-company-data-cobalt",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "us-company-data-cobalt",
                inputs: data.input.body ?? {},
                max_price_cents: 250,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 2.5 },
        },
    },
});
