import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `jsdoc-generate`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "JSDoc Generator",
        summary:
            "Add JSDoc comments to JavaScript and TypeScript functions and classes, with parameter, return and thrown types.",
        description:
            "Add JSDoc comments to JavaScript and TypeScript functions and classes, with parameter, return and thrown types. Source: Claude API (JSDoc documentation generation).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/jsdoc-generate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "jsdoc-generate",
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
