import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/kyb-essentials-no/execute, EUR 1.50. */
export default defineEndpoint({
    meta: {
        displayName: "KYB Essentials - Norway",
        summary:
            "Quick verification of a Norwegian company. Confirms the company exists in the official registry, validates VAT registration (from registry data or a VAT number you provide), screens against international sanctions lists, and checks LEI status.",
        description:
            "Quick verification of a Norwegian company. Confirms the company exists in the official registry, validates VAT registration (from registry data or a VAT number you provide), screens against international sanctions lists, and checks LEI status. Bundles: norwegian-company-data, vat-validate, sanctions-check, lei-lookup.",
        categories: ["compliance", "company-enrichment"],
    },
    endpoint: "/x402/v2/solutions/kyb-essentials-no",
    request: {
        method: "POST",
        path: "/v1/solutions/kyb-essentials-no/execute",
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
