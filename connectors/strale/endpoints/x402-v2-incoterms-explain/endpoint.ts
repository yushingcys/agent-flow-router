import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `incoterms-explain`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "Incoterms Explainer",
        summary:
            "Explain any Incoterms 2020 rule: what the seller and buyer each do, where risk and cost pass, and when to use it.",
        description:
            "Explain any Incoterms 2020 rule: what the seller and buyer each do, where risk and cost pass, and when to use it. Source: Algorithmic (ICC Incoterms 2020 rule database).",
        categories: ["reference-data"],
    },
    endpoint: "/x402/v2/incoterms-explain",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "incoterms-explain",
                inputs: data.input.body ?? {},
                max_price_cents: 3,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.03 },
        },
    },
});
