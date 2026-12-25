import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `marketplace-fee-calculate`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Marketplace Fee Calculator",
        summary:
            "Work out US seller fees on Amazon, eBay, Etsy and Shopify. Returns total fees, net revenue and the breakdown.",
        description:
            "Work out US seller fees on Amazon, eBay, Etsy and Shopify. Returns total fees, net revenue and the breakdown. Source: Algorithmic (marketplace fee structures: Amazon, eBay, Etsy, Shopify).",
        categories: ["financial-data"],
    },
    endpoint: "/x402/v2/marketplace-fee-calculate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "marketplace-fee-calculate",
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
