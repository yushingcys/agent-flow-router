import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `regex-generate`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Regex Generator",
        summary:
            "Describe what to match in plain English and get a tested regular expression, checked against your examples if you give them.",
        description:
            "Describe what to match in plain English and get a tested regular expression, checked against your examples if you give them. Source: Claude API (regex pattern generation).",
        categories: ["data-validation"],
    },
    endpoint: "/x402/v2/regex-generate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "regex-generate",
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
