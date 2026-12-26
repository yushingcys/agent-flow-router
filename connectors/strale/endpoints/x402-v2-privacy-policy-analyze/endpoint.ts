import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `privacy-policy-analyze`, EUR 0.30. */
export default defineEndpoint({
    meta: {
        displayName: "Privacy Policy Analysis",
        summary:
            "Read a company's privacy policy and pull out the data collected, purposes, third parties, user rights and GDPR and CCPA signals.",
        description:
            "Read a company's privacy policy and pull out the data collected, purposes, third parties, user rights and GDPR and CCPA signals. Source: HTTP fetch + Claude API (privacy policy analysis).",
        categories: ["web-extraction"],
    },
    endpoint: "/x402/v2/privacy-policy-analyze",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "privacy-policy-analyze",
                inputs: data.input.body ?? {},
                max_price_cents: 30,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.3 },
        },
    },
});
