import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `employment-cost-estimate`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "Employment Cost Estimate",
        summary:
            "Estimate the total employer cost and the net salary for a role in 20+ countries, including social contributions, pension and income tax.",
        description:
            "Estimate the total employer cost and the net salary for a role in 20+ countries, including social contributions, pension and income tax. Source: Algorithmic (employment cost calculation by country, tax rules).",
        categories: ["reference-data"],
    },
    endpoint: "/x402/v2/employment-cost-estimate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "employment-cost-estimate",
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
