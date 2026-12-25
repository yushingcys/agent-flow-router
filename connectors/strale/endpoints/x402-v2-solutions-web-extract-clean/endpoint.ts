import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/web-extract-clean/execute, EUR 0.30. */
export default defineEndpoint({
    meta: {
        displayName: "Web Extract & Clean",
        summary:
            "Fetch a web page, convert it to clean markdown, and strip PII automatically. Ready for your RAG pipeline.",
        description:
            "Fetch a web page, convert it to clean markdown, and strip PII automatically. Ready for your RAG pipeline. Bundles: url-to-markdown, pii-redact.",
        categories: ["web-scraping"],
    },
    endpoint: "/x402/v2/solutions/web-extract-clean",
    request: {
        method: "POST",
        path: "/v1/solutions/web-extract-clean/execute",
    },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 30 },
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
