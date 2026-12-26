import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/gdpr-audit/execute, EUR 1.00. */
export default defineEndpoint({
    meta: {
        displayName: "Website GDPR Audit",
        summary:
            "Is this website GDPR compliant? Scans cookies, consent mechanisms, privacy policy, SSL, and identifies the relevant data protection authority.",
        description:
            "Is this website GDPR compliant? Scans cookies, consent mechanisms, privacy policy, SSL, and identifies the relevant data protection authority. Bundles: gdpr-website-check, cookie-scan, privacy-policy-analyze, ssl-check, data-protection-authority-lookup.",
        categories: ["compliance"],
    },
    endpoint: "/x402/v2/solutions/gdpr-audit",
    request: { method: "POST", path: "/v1/solutions/gdpr-audit/execute" },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 100 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 1 },
        },
    },
});
