import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `risk-narrative-generate`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Risk Summary Writer",
        summary:
            "Write a plain-language risk summary from the results of company or invoice checks, for a reviewer who is not technical.",
        description:
            "Write a plain-language risk summary from the results of company or invoice checks, for a reviewer who is not technical. Source: Claude Sonnet (Anthropic API).",
        categories: ["compliance"],
    },
    endpoint: "/x402/v2/risk-narrative-generate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "risk-narrative-generate",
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
