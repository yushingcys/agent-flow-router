import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `return-policy-extract`, EUR 0.20. */
export default defineEndpoint({
    meta: {
        displayName: "Return Policy Extraction",
        summary:
            "Read a shop's return policy: the return window, conditions, exclusions and how to return.",
        description:
            "Read a shop's return policy: the return window, conditions, exclusions and how to return. Source: Retailer policy pages (web scraping) + Claude API extraction.",
        categories: ["web-extraction"],
    },
    endpoint: "/x402/v2/return-policy-extract",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "return-policy-extract",
                inputs: data.input.body ?? {},
                max_price_cents: 20,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.2 },
        },
    },
});
