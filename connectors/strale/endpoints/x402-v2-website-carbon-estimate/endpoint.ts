import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `website-carbon-estimate`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Website Carbon Estimate",
        summary:
            "Estimate the CO2 of loading a page's HTML document (images and scripts not counted), with an A+ to F rating and a yearly figure.",
        description:
            "Estimate the CO2 of loading a page's HTML document (images and scripts not counted), with an A+ to F rating and a yearly figure. Source: HTTP fetch + algorithmic estimation (page weight analysis).",
        categories: ["domain-intelligence"],
    },
    endpoint: "/x402/v2/website-carbon-estimate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "website-carbon-estimate",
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
