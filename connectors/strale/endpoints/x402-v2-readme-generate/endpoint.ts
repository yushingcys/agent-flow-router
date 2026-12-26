import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `readme-generate`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "README Generator",
        summary:
            "Write a README from a project description, with installation, usage, API and contributing sections.",
        description:
            "Write a README from a project description, with installation, usage, API and contributing sections. Source: Claude API (README generation).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/readme-generate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "readme-generate",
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
