import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/enhanced-due-diligence/execute, EUR 3.00. */
export default defineEndpoint({
    meta: {
        displayName: "Enhanced Due Diligence",
        summary:
            "Comprehensive due diligence on a company: registry verification, beneficial ownership, sanctions screening and adverse media analysis. Returns everything a compliance officer needs in one call.",
        description:
            "Comprehensive due diligence on a company: registry verification, beneficial ownership, sanctions screening and adverse media analysis. Returns everything a compliance officer needs in one call. Bundles: uk-company-data, beneficial-ownership-lookup, sanctions-check, adverse-media-check.",
        categories: ["compliance", "company-enrichment"],
    },
    endpoint: "/x402/v2/solutions/enhanced-due-diligence",
    request: {
        method: "POST",
        path: "/v1/solutions/enhanced-due-diligence/execute",
    },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 300 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 3 },
        },
    },
});
