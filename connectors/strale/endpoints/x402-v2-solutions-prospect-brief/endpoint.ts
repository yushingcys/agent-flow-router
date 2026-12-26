import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/prospect-brief/execute, EUR 0.30. */
export default defineEndpoint({
    meta: {
        displayName: "Prospect Brief",
        summary:
            "Profile the domain behind a prospect's email: address validity, mail-server setup, domain reputation, and the tech stack running on that domain.",
        description:
            "Profile the domain behind a prospect's email: address validity, mail-server setup, domain reputation, and the tech stack running on that domain. Bundles: email-validate, email-deliverability-check, domain-reputation, tech-stack-detect.",
        categories: ["people-enrichment", "company-enrichment"],
    },
    endpoint: "/x402/v2/solutions/prospect-brief",
    request: { method: "POST", path: "/v1/solutions/prospect-brief/execute" },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 30 },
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
