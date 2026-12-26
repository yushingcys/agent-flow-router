import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `github-repo-compare`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "GitHub Repo Comparison",
        summary:
            "Compare two GitHub repositories side by side: stars, forks, activity, language, topics and licence.",
        description:
            "Compare two GitHub repositories side by side: stars, forks, activity, language, topics and licence. Source: GitHub REST API (public repository comparison).",
        categories: ["github"],
    },
    endpoint: "/x402/v2/github-repo-compare",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "github-repo-compare",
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
