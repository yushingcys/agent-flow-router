import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `estonian-company-data`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Estonian Company Data",
        summary:
            "Look up an Estonian company in the e-Business Register by its 8-digit registry code or name. Returns company details and legal representatives.",
        description:
            "Look up an Estonian company in the e-Business Register by its 8-digit registry code or name. Returns company details and legal representatives. Source: Äriregister / Estonian Business Register.",
        categories: ["company-enrichment"],
        notes: [
            "Provide at least one of: `registry_code`, `company_name`, `name`, `query`, `task`.",
        ],
    },
    endpoint: "/x402/v2/estonian-company-data",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "estonian-company-data",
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
