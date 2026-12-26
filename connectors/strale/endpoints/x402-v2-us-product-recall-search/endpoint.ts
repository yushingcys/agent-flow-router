import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `us-product-recall-search`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "US Product Recall Search",
        summary:
            "Search US CPSC product recalls by keyword or manufacturer: title, date, hazard, affected products and manufacturer.",
        description:
            "Search US CPSC product recalls by keyword or manufacturer: title, date, hazard, affected products and manufacturer. Source: U.S. Consumer Product Safety Commission (CPSC) Recalls API.",
        categories: ["government-data"],
        notes: ["Provide at least one of: `query`, `manufacturer`, `task`."],
    },
    endpoint: "/x402/v2/us-product-recall-search",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "us-product-recall-search",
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
