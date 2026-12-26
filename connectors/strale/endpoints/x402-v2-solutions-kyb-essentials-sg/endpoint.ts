import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/kyb-essentials-sg/execute, EUR 1.47. */
export default defineEndpoint({
    meta: {
        displayName: "KYB Essentials - Singapore",
        summary:
            "Quick verification of a Singaporean company. Confirms the company exists in the official registry, screens against international sanctions lists, and checks LEI status.",
        description:
            "Quick verification of a Singaporean company. Confirms the company exists in the official registry, screens against international sanctions lists, and checks LEI status. Bundles: singapore-company-data, sanctions-check, lei-lookup.",
        categories: ["compliance", "company-enrichment"],
    },
    endpoint: "/x402/v2/solutions/kyb-essentials-sg",
    request: {
        method: "POST",
        path: "/v1/solutions/kyb-essentials-sg/execute",
    },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 147 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 1.47 },
        },
    },
});
