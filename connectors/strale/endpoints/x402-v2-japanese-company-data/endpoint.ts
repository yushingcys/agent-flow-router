import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `japanese-company-data`, EUR 0.80. */
export default defineEndpoint({
    meta: {
        displayName: "Japanese Company Data",
        summary:
            "Look up a Japanese company in the National Tax Agency's corporate number system by its 13-digit number or name.",
        description:
            "Look up a Japanese company in the National Tax Agency's corporate number system by its 13-digit number or name. Source: National Tax Agency Corporate Number Web-API v4 (Japan).",
        categories: ["company-enrichment"],
        notes: [
            "Provide at least one of: `corporate_number`, `company_name`, `task`.",
        ],
    },
    endpoint: "/x402/v2/japanese-company-data",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "japanese-company-data",
                inputs: data.input.body ?? {},
                max_price_cents: 80,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.8 },
        },
    },
});
