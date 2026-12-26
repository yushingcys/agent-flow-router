import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `swiss-company-data`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Swiss Company Data",
        summary:
            "Look up a Swiss company in Zefix, the Federal Office of Justice register, by UID, EHRA ID or name.",
        description:
            "Look up a Swiss company in Zefix, the Federal Office of Justice register, by UID, EHRA ID or name. Source: Zefix PublicREST API (Federal Office of Justice, Switzerland).",
        categories: ["company-enrichment"],
    },
    endpoint: "/x402/v2/swiss-company-data",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "swiss-company-data",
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
