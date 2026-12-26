import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/lead-enrich/execute, EUR 0.27. */
export default defineEndpoint({
    meta: {
        displayName: "Lead Enrichment & Qualification",
        summary:
            "Everything your sales agent needs from one email address - validation, domain intel, reputation, registrar, and tech stack detection.",
        description:
            "Everything your sales agent needs from one email address - validation, domain intel, reputation, registrar, and tech stack detection. Bundles: email-validate, dns-lookup, domain-reputation, whois-lookup, tech-stack-detect.",
        categories: ["people-enrichment", "company-enrichment"],
    },
    endpoint: "/x402/v2/solutions/lead-enrich",
    request: { method: "POST", path: "/v1/solutions/lead-enrich/execute" },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 27 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.27 },
        },
    },
});
