import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `pdf-extract`, EUR 0.30. */
export default defineEndpoint({
    meta: {
        displayName: "PDF Data Extraction",
        summary:
            "Extract structured data from a PDF supplied as a URL or file. Returns JSON fields shaped by your instructions.",
        description:
            "Extract structured data from a PDF supplied as a URL or file. Returns JSON fields shaped by your instructions. Source: Claude API (PDF document analysis and data extraction).",
        categories: ["text-processing"],
    },
    endpoint: "/x402/v2/pdf-extract",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "pdf-extract",
                inputs: data.input.body ?? {},
                max_price_cents: 30,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.3 },
        },
    },
});
