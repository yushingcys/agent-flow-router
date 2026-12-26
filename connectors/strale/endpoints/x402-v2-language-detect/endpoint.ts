import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `language-detect`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "Language Detection",
        summary:
            "Identify the likely language of supplied text. Returns the detected language, confidence and alternative language candidates.",
        description:
            "Identify the likely language of supplied text. Returns the detected language, confidence and alternative language candidates. Source: franc (trigram language detection).",
        categories: ["text-processing"],
    },
    endpoint: "/x402/v2/language-detect",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "language-detect",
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
