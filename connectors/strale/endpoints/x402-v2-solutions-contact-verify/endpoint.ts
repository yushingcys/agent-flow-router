import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/contact-verify/execute, EUR 0.25. */
export default defineEndpoint({
    meta: {
        displayName: "Contact Verification",
        summary:
            "Verify a contact's email, phone number, and address in parallel. Returns validation status for each channel. Essential for CRM hygiene and lead qualification.",
        description:
            "Verify a contact's email, phone number, and address in parallel. Returns validation status for each channel. Essential for CRM hygiene and lead qualification. Bundles: email-validate, phone-validate, address-validate.",
        categories: ["people-enrichment"],
    },
    endpoint: "/x402/v2/solutions/contact-verify",
    request: { method: "POST", path: "/v1/solutions/contact-verify/execute" },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 25 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.25 },
        },
    },
});
