import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `receipt-categorize`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Receipt Categorisation",
        summary:
            "Read a receipt and file it: supplier, date, amount, tax, currency, expense category and line items, ready for an expense report.",
        description:
            "Read a receipt and file it: supplier, date, amount, tax, currency, expense category and line items, ready for an expense report. Source: Claude API (receipt categorization and data extraction).",
        categories: ["text-processing"],
    },
    endpoint: "/x402/v2/receipt-categorize",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "receipt-categorize",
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
