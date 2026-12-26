import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `iso-country-lookup`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "Country Lookup",
        summary:
            "Look up a country by name or ISO code: region, capital, currency, and EU, Schengen and euro membership.",
        description:
            "Look up a country by name or ISO code: region, capital, currency, and EU, Schengen and euro membership. Source: Algorithmic (ISO 3166-1 country code database).",
        categories: ["reference-data"],
    },
    endpoint: "/x402/v2/iso-country-lookup",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "iso-country-lookup",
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
