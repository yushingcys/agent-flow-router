import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `exchange-rate`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "Exchange Rate",
        summary:
            "Get the current exchange rate between two currencies from the European Central Bank, with the inverse rate and the date.",
        description:
            "Get the current exchange rate between two currencies from the European Central Bank, with the inverse rate and the date. Source: European Central Bank daily reference rates; Frankfurter blended central-bank rates for currencies the ECB does not publish.",
        categories: ["financial-data"],
        notes: [
            "Runs the same Strale capability as `x402/exchange-rate`; both x402 protocol versions are listed.",
        ],
    },
    endpoint: "/x402/v2/exchange-rate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "exchange-rate",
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
