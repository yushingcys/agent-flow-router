import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `shipping-cost-estimate`, EUR 0.15. */
export default defineEndpoint({
    meta: {
        displayName: "Shipping Cost Estimate",
        summary:
            "Estimate PostNord, DHL and UPS shipping costs by origin, destination, weight and service level.",
        description:
            "Estimate PostNord, DHL and UPS shipping costs by origin, destination, weight and service level. Source: Algorithmic (dimensional weight + zone-based rate estimation).",
        categories: ["reference-data"],
    },
    endpoint: "/x402/v2/shipping-cost-estimate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "shipping-cost-estimate",
                inputs: data.input.body ?? {},
                max_price_cents: 15,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.15 },
        },
    },
});
