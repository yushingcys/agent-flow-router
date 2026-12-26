import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `financial-year-dates`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "Financial Year Dates",
        summary:
            "Look up reference financial-year dates, tax filing deadlines and VAT filing frequency for a supported country.",
        description:
            "Look up reference financial-year dates, tax filing deadlines and VAT filing frequency for a supported country. Source: Algorithmic (fiscal year calculation by jurisdiction).",
        categories: ["reference-data"],
    },
    endpoint: "/x402/v2/financial-year-dates",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "financial-year-dates",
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
