import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/kyb-essentials-us/execute, EUR 1.50. */
export default defineEndpoint({
    meta: {
        displayName: "KYB Essentials - United States",
        summary:
            "Quick verification of a US company. Looks the company up among those that file with the SEC and returns its filing dates (SEC data does not show legal status), screens against international sanctions lists, and checks LEI status.",
        description:
            "Quick verification of a US company. Looks the company up among those that file with the SEC and returns its filing dates (SEC data does not show legal status), screens against international sanctions lists, and checks LEI status. Bundles: us-company-data, sanctions-check, lei-lookup.",
        categories: ["compliance", "company-enrichment"],
    },
    endpoint: "/x402/v2/solutions/kyb-essentials-us",
    request: {
        method: "POST",
        path: "/v1/solutions/kyb-essentials-us/execute",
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
