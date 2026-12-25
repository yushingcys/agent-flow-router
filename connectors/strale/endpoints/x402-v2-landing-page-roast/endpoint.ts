import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `landing-page-roast`, EUR 0.50. */
export default defineEndpoint({
    meta: {
        displayName: "Landing Page Roast",
        summary:
            "Get an AI critique of a landing page: an overall score, the headline, call to action, value proposition and trust signals, with issues and fixes.",
        description:
            "Get an AI critique of a landing page: an overall score, the headline, call to action, value proposition and trust signals, with issues and fixes. Source: HTTP fetch + Claude API (conversion analysis).",
        categories: ["seo"],
    },
    endpoint: "/x402/v2/landing-page-roast",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "landing-page-roast",
                inputs: data.input.body ?? {},
                max_price_cents: 50,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.5 },
        },
    },
});
