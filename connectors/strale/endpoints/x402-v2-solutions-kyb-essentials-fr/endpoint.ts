import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/kyb-essentials-fr/execute, EUR 1.50. */
export default defineEndpoint({
    meta: {
        displayName: "KYB Essentials - France",
        summary:
            "Quick verification of a French company. Confirms the company exists in the official registry, validates VAT registration (from registry data or a VAT number you provide), screens against international sanctions lists, checks LEI status, and lists insolvency notices from the official French gazette (BODACC).",
        description:
            "Quick verification of a French company. Confirms the company exists in the official registry, validates VAT registration (from registry data or a VAT number you provide), screens against international sanctions lists, checks LEI status, and lists insolvency notices from the official French gazette (BODACC). Bundles: french-company-data, vat-validate, sanctions-check, lei-lookup, french-insolvency-check.",
        categories: ["compliance", "company-enrichment"],
    },
    endpoint: "/x402/v2/solutions/kyb-essentials-fr",
    request: {
        method: "POST",
        path: "/v1/solutions/kyb-essentials-fr/execute",
    },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 150 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 1.5 },
        },
    },
});
