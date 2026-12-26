import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `domain-contact-extract`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Domain Contact Extraction",
        summary:
            "Read published company contact channels from a website: role email addresses, phone numbers, postal address and social links.",
        description:
            "Read published company contact channels from a website: role email addresses, phone numbers, postal address and social links. Source: Company's own public website (direct HTTP fetch, no vendor).",
        categories: ["company-enrichment"],
        notes: ["Provide at least one of: `domain`, `url`, `website`, `site`."],
    },
    endpoint: "/x402/v2/domain-contact-extract",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "domain-contact-extract",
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
