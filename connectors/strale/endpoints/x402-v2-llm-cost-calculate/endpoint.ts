import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `llm-cost-calculate`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "LLM Cost Calculator",
        summary:
            "Estimate prompt and completion costs using reference prices for supported models. Returns token estimates, costs and cheaper options.",
        description:
            "Estimate prompt and completion costs using reference prices for supported models. Returns token estimates, costs and cheaper options. Source: Algorithmic (LLM pricing calculation, static rate table).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/llm-cost-calculate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "llm-cost-calculate",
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
