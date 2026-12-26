import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `uk-disqualified-director-check`, EUR 0.10. */
export default defineEndpoint({
    meta: {
        displayName: "UK Disqualified Director Check",
        summary:
            "Search the UK register of disqualified directors by name, or fetch one full record by officer ID: dates, court, reason and the companies involved.",
        description:
            "Search the UK register of disqualified directors by name, or fetch one full record by officer ID: dates, court, reason and the companies involved. Source: UK Companies House (Disqualified Officers register).",
        categories: ["compliance"],
        notes: ["Provide at least one of: `name`, `officer_id`, `task`."],
    },
    endpoint: "/x402/v2/uk-disqualified-director-check",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "uk-disqualified-director-check",
                inputs: data.input.body ?? {},
                max_price_cents: 10,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.1 },
        },
    },
});
