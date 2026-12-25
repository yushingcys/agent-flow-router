import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/website-launch-check/execute, EUR 0.75. */
export default defineEndpoint({
    meta: {
        displayName: "Website Launch Check",
        summary:
            "Is this site ready to launch? Uptime, redirects, robots.txt, sitemap, security headers, social preview, speed and accessibility in one call.",
        description:
            "Is this site ready to launch? Uptime, redirects, robots.txt, sitemap, security headers, social preview, speed and accessibility in one call. Bundles: uptime-check, redirect-trace, robots-txt-parse, sitemap-parse, header-security-check, og-image-check, page-speed-test, accessibility-audit.",
        categories: ["domain-intelligence"],
    },
    endpoint: "/x402/v2/solutions/website-launch-check",
    request: {
        method: "POST",
        path: "/v1/solutions/website-launch-check/execute",
    },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 75 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.75 },
        },
    },
});
