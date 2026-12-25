import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/competitor-snapshot/execute, EUR 1.54. */
export default defineEndpoint({
    meta: {
        displayName: "Competitive Intelligence Snapshot",
        summary:
            "Tech stack, SEO, landing page analysis, social presence - the competitive read your agent can run in seconds.",
        description:
            "Tech stack, SEO, landing page analysis, social presence - the competitive read your agent can run in seconds. Bundles: tech-stack-detect, seo-audit, landing-page-roast, social-profile-check.",
        categories: ["company-enrichment", "seo"],
    },
    endpoint: "/x402/v2/solutions/competitor-snapshot",
    request: {
        method: "POST",
        path: "/v1/solutions/competitor-snapshot/execute",
    },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 154 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 1.54 },
        },
    },
});
