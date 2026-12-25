import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `hs-code-lookup`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "HS Code Lookup",
        summary:
            "Suggest HS commodity codes for a product description, with alternatives and confidence. A suggestion, not an official customs classification.",
        description:
            "Suggest HS commodity codes for a product description, with alternatives and confidence. A suggestion, not an official customs classification. Source: Claude Haiku (Anthropic API) - LLM classification, no WCO database.",
        categories: ["reference-data"],
    },
    endpoint: "/x402/v2/hs-code-lookup",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "hs-code-lookup",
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
