import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `regex-explain`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Regex Explainer",
        summary:
            "Explain a regular expression in plain English, piece by piece, and optionally test it against sample strings.",
        description:
            "Explain a regular expression in plain English, piece by piece, and optionally test it against sample strings. Source: Claude API (regex pattern explanation).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/regex-explain",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "regex-explain",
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
