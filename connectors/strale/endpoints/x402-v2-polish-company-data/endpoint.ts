import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `polish-company-data`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Polish Company Data",
        summary:
            "Look up a Polish company in KRS, the National Court Register, by its 10-digit KRS number. Returns name, legal form, address and registration date.",
        description:
            "Look up a Polish company in KRS, the National Court Register, by its 10-digit KRS number. Returns name, legal form, address and registration date. Source: KRS / Krajowy Rejestr Sądowy (Polish National Court Register).",
        categories: ["company-enrichment"],
    },
    endpoint: "/x402/v2/polish-company-data",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "polish-company-data",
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
