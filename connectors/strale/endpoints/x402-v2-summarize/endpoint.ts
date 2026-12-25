import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `summarize`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Text Summary",
        summary:
            "Summarise text as a paragraph, bullet points or a single sentence, up to the length you set.",
        description:
            "Summarise text as a paragraph, bullet points or a single sentence, up to the length you set. Source: Claude API (text summarization).",
        categories: ["text-processing"],
    },
    endpoint: "/x402/v2/summarize",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "summarize",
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
