import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `workflow-security-audit`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "Workflow Security Audit",
        summary:
            "Check a GitHub Actions workflow for potential supply-chain risks. Returns findings, severity counts and a risk level.",
        description:
            "Check a GitHub Actions workflow for potential supply-chain risks. Returns findings, severity counts and a risk level. Source: Static analysis (YAML parsing + pattern matching).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/workflow-security-audit",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "workflow-security-audit",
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
