import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `openapi-generate`, EUR 0.15. */
export default defineEndpoint({
    meta: {
        displayName: "OpenAPI Generator",
        summary:
            "Write a complete OpenAPI 3.1 specification from a plain-language description of an API.",
        description:
            "Write a complete OpenAPI 3.1 specification from a plain-language description of an API. Source: Claude API (OpenAPI specification generation).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/openapi-generate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "openapi-generate",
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
