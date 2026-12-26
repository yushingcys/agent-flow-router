import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `terms-of-service-extract`, EUR 0.30. */
export default defineEndpoint({
    meta: {
        displayName: "Terms of Service Extraction",
        summary:
            "Pull the key clauses out of a company's terms of service: governing law, arbitration, termination and limits of liability.",
        description:
            "Pull the key clauses out of a company's terms of service: governing law, arbitration, termination and limits of liability. Source: HTTP fetch + Claude API (ToS clause extraction).",
        categories: ["web-extraction"],
    },
    endpoint: "/x402/v2/terms-of-service-extract",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "terms-of-service-extract",
                inputs: data.input.body ?? {},
                max_price_cents: 30,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.3 },
        },
    },
});
