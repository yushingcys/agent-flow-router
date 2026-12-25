import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `country-economic-indicators`, EUR 0.08. */
export default defineEndpoint({
    meta: {
        displayName: "Country Economic Indicators",
        summary:
            "Get a country's GDP, growth, CPI inflation, unemployment rate and population from the World Bank, for judging a counterparty's jurisdiction.",
        description:
            "Get a country's GDP, growth, CPI inflation, unemployment rate and population from the World Bank, for judging a counterparty's jurisdiction. Source: World Bank Indicators (WDI) API.",
        categories: ["financial-data"],
    },
    endpoint: "/x402/v2/country-economic-indicators",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "country-economic-indicators",
                inputs: data.input.body ?? {},
                max_price_cents: 8,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.08 },
        },
    },
});
