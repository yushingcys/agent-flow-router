import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `cz-company-data`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Czech Company Data",
        summary:
            "Look up a Czech company in ARES, the Ministry of Finance register, by IČO or company name.",
        description:
            "Look up a Czech company in ARES, the Ministry of Finance register, by IČO or company name. Source: ARES (Czech Ministry of Finance).",
        categories: ["company-enrichment"],
    },
    endpoint: "/x402/v2/cz-company-data",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "cz-company-data",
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
