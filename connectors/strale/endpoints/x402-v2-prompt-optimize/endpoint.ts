import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `prompt-optimize`, EUR 0.15. */
export default defineEndpoint({
    meta: {
        displayName: "Prompt Optimiser",
        summary:
            "Suggest improvements to a prompt for a chosen goal. Returns revised text, an explanation of changes and estimated clarity scores.",
        description:
            "Suggest improvements to a prompt for a chosen goal. Returns revised text, an explanation of changes and estimated clarity scores. Source: Claude API (prompt engineering optimization).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/prompt-optimize",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "prompt-optimize",
                inputs: data.input.body ?? {},
                max_price_cents: 15,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.15 },
        },
    },
});
