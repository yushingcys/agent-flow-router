import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `page-exists`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "Page Existence Check",
        summary:
            "Assess whether a URL returns page content or missing-page signals. Returns an existence result, confidence and supporting checks.",
        description:
            "Assess whether a URL returns page content or missing-page signals. Returns an existence result, confidence and supporting checks. Source: HTTP fetch + content heuristics.",
        categories: ["domain-intelligence"],
    },
    endpoint: "/x402/v2/page-exists",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "page-exists",
                inputs: data.input.body ?? {},
                max_price_cents: 2,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
