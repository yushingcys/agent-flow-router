import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `competitor-compare`, EUR 1.00. */
export default defineEndpoint({
    meta: {
        displayName: "Competitor Comparison",
        summary:
            "Compare two companies' websites: positioning, pricing model, features, audience, trust signals and content, with a strategic read.",
        description:
            "Compare two companies' websites: positioning, pricing model, features, audience, trust signals and content, with a strategic read. Source: HTTP fetch + Claude API (competitive analysis).",
        categories: ["company-enrichment"],
    },
    endpoint: "/x402/v2/competitor-compare",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "competitor-compare",
                inputs: data.input.body ?? {},
                max_price_cents: 100,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 1 },
        },
    },
});
