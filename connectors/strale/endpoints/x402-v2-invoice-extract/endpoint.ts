import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `invoice-extract`, EUR 0.50. */
export default defineEndpoint({
    meta: {
        displayName: "Invoice and Receipt Extraction",
        summary:
            "Read an invoice or receipt from an image or PDF. Returns line items, totals, dates, supplier details and VAT amounts.",
        description:
            "Read an invoice or receipt from an image or PDF. Returns line items, totals, dates, supplier details and VAT amounts. Source: Claude API (document analysis and data extraction).",
        categories: ["text-processing"],
    },
    endpoint: "/x402/v2/invoice-extract",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "invoice-extract",
                inputs: data.input.body ?? {},
                max_price_cents: 50,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.5 },
        },
    },
});
