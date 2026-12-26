import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `github-actions-generate`, EUR 0.15. */
export default defineEndpoint({
    meta: {
        displayName: "GitHub Actions Workflow Generator",
        summary:
            "Generate a CI/CD workflow for GitHub Actions for your language, framework and deploy target, such as Railway, Vercel or Fly.",
        description:
            "Generate a CI/CD workflow for GitHub Actions for your language, framework and deploy target, such as Railway, Vercel or Fly. Source: Claude API (GitHub Actions workflow generation).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/github-actions-generate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "github-actions-generate",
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
