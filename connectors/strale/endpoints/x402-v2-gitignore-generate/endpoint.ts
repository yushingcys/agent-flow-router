import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `gitignore-generate`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "Gitignore Generator",
        summary:
            "Generate a .gitignore for your languages, frameworks and editors, from TypeScript, Python, Go and Rust to Next.js, Django, VS Code and IntelliJ.",
        description:
            "Generate a .gitignore for your languages, frameworks and editors, from TypeScript, Python, Go and Rust to Next.js, Django, VS Code and IntelliJ. Source: Algorithmic (gitignore template generation by project type).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/gitignore-generate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "gitignore-generate",
                inputs: data.input.body ?? {},
                max_price_cents: 3,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.03 },
        },
    },
});
