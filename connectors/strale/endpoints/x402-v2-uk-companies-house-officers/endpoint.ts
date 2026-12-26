import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `uk-companies-house-officers`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "UK Company Officers",
        summary:
            "List the directors and secretaries of a UK company from Companies House, current and resigned, with appointment dates.",
        description:
            "List the directors and secretaries of a UK company from Companies House, current and resigned, with appointment dates. Source: Companies House API (UK Government, officer records).",
        categories: ["company-enrichment"],
    },
    endpoint: "/x402/v2/uk-companies-house-officers",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "uk-companies-house-officers",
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
