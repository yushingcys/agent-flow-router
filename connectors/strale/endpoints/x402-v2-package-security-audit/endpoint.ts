import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `package-security-audit`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Package Security Audit",
        summary:
            "Audit an npm or PyPI package for security risks, including signs of a supply-chain attack.",
        description:
            "Audit an npm or PyPI package for security risks, including signs of a supply-chain attack. Source: OSV.dev + deps.dev + npm Registry + PyPI.",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/package-security-audit",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "package-security-audit",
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
