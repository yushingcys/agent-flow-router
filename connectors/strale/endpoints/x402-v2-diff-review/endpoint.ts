import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `diff-review`, EUR 0.10. */
export default defineEndpoint({
    meta: {
        displayName: "Diff Review",
        summary:
            "Review a git diff for potential bugs, security issues, error handling and test gaps. Returns findings with severity and file references.",
        description:
            "Review a git diff for potential bugs, security issues, error handling and test gaps. Returns findings with severity and file references. Source: Claude Haiku (diff analysis).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/diff-review",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "diff-review",
                inputs: data.input.body ?? {},
                max_price_cents: 10,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.1 },
        },
    },
});
