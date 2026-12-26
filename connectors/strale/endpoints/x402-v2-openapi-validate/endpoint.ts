import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `openapi-validate`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "OpenAPI Validation",
        summary:
            "Validate an OpenAPI 3.x specification: required fields, endpoint definitions and schema references.",
        description:
            "Validate an OpenAPI 3.x specification: required fields, endpoint definitions and schema references. Source: Algorithmic (OpenAPI 3.x specification validation).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/openapi-validate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "openapi-validate",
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
