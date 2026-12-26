import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `pii-redact`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "PII Redaction",
        summary:
            "Redact personal details from supplied text. Returns redacted text, detected data types and counts; the submitted input is retained for 90 days.",
        description:
            "Redact personal details from supplied text. Returns redacted text, detected data types and counts; the submitted input is retained for 90 days. Source: AI model (Anthropic API) identifies personal data in the submitted text; the text is sent to Anthropic for processing.",
        categories: ["data-processing"],
    },
    endpoint: "/x402/v2/pii-redact",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "pii-redact",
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
