import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `tech-stack-detect`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "Tech Stack Detection",
        summary:
            "Detect the technology a website runs on (CMS, frameworks, analytics, CDN, payments and marketing tools) from its headers and HTML.",
        description:
            "Detect the technology a website runs on (CMS, frameworks, analytics, CDN, payments and marketing tools) from its headers and HTML. Source: Homepage HTTP response (headers, cookies, HTML) and public DNS records (MX, TXT, NS, CNAME).",
        categories: ["domain-intelligence"],
        notes: [
            "Provide at least one of: `url`, `domain`.",
            "Runs the same Strale capability as `x402/tech-stack-detect`; both x402 protocol versions are listed.",
        ],
    },
    endpoint: "/x402/v2/tech-stack-detect",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "tech-stack-detect",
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
