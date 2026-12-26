import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `greek-company-data`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Greek Company Data",
        summary:
            "Look up a Greek company in GEMI by registry number or tax ID, including identity, status, address and directors where available.",
        description:
            "Look up a Greek company in GEMI by registry number or tax ID, including identity, status, address and directors where available. Source: GEMI Open Data API - Γενικό Εμπορικό Μητρώο (Greek Business Registry).",
        categories: ["company-enrichment"],
    },
    endpoint: "/x402/v2/greek-company-data",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "greek-company-data",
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
