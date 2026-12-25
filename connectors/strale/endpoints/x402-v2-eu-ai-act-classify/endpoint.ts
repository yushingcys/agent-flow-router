import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `eu-ai-act-classify`, EUR 0.20. */
export default defineEndpoint({
    meta: {
        displayName: "EU AI Act Classification",
        summary:
            "Classify an AI system's risk level under the EU AI Act, by rules drawn from Article 5, 6 and 50 and Annex III.",
        description:
            "Classify an AI system's risk level under the EU AI Act, by rules drawn from Article 5, 6 and 50 and Annex III. Source: Algorithmic (rule-based classification against EU AI Act Annex III, Articles 5/6/50).",
        categories: ["compliance"],
    },
    endpoint: "/x402/v2/eu-ai-act-classify",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "eu-ai-act-classify",
                inputs: data.input.body ?? {},
                max_price_cents: 20,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.2 },
        },
    },
});
