import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `email-auth-check`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "Email Authentication Check",
        summary:
            "Check a domain's email authentication from live DNS: SPF, DMARC policy, mail servers and DKIM selectors. The check to run before sending outreach.",
        description:
            "Check a domain's email authentication from live DNS: SPF, DMARC policy, mail servers and DKIM selectors. The check to run before sending outreach. Source: Live DNS (TXT/MX lookups).",
        categories: ["data-validation"],
        notes: ["Provide at least one of: `domain`, `email`, `task`."],
    },
    endpoint: "/x402/v2/email-auth-check",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "email-auth-check",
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
