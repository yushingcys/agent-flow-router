import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `pr-description-generate`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Pull Request Description Generator",
        summary:
            "Write a pull request description from a diff or commits: title, summary, list of changes and testing steps.",
        description:
            "Write a pull request description from a diff or commits: title, summary, list of changes and testing steps. Source: Claude API (pull request description generation).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/pr-description-generate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "pr-description-generate",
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
