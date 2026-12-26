import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `breach-exposure-check`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Breach Exposure Check",
        summary:
            "Find reported breaches of a company's own domain, with dates, affected-account counts and exposed data categories.",
        description:
            "Find reported breaches of a company's own domain, with dates, affected-account counts and exposed data categories. Source: Have I Been Pwned breach database.",
        categories: ["compliance"],
    },
    endpoint: "/x402/v2/breach-exposure-check",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "breach-exposure-check",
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
