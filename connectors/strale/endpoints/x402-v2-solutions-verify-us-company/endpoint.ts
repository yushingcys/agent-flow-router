import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/verify-us-company/execute, EUR 1.30. */
export default defineEndpoint({
    meta: {
        displayName: "US Company Verify",
        summary:
            "Look up a US company that files with the SEC, using EDGAR data, screen it against international sanctions lists, and scan for adverse media coverage. Filing data and dates, sanctions and media check. SEC data does not show a company's legal status.",
        description:
            "Look up a US company that files with the SEC, using EDGAR data, screen it against international sanctions lists, and scan for adverse media coverage. Filing data and dates, sanctions and media check. SEC data does not show a company's legal status. Bundles: us-company-data, sanctions-check, adverse-media-check.",
        categories: ["compliance", "company-enrichment"],
    },
    endpoint: "/x402/v2/solutions/verify-us-company",
    request: {
        method: "POST",
        path: "/v1/solutions/verify-us-company/execute",
    },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 130 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 1.3 },
        },
    },
});
