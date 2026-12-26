import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/kyc-finland/execute, EUR 1.50. */
export default defineEndpoint({
    meta: {
        displayName: "Nordic KYC - Finland",
        summary:
            "Check if a Finnish company is real and safe to do business with. Official registry data, VAT validation, sanctions screening and adverse media scan in one call.",
        description:
            "Check if a Finnish company is real and safe to do business with. Official registry data, VAT validation, sanctions screening and adverse media scan in one call. Bundles: finnish-company-data, vat-validate, sanctions-check, adverse-media-check.",
        categories: ["compliance", "company-enrichment"],
    },
    endpoint: "/x402/v2/solutions/kyc-finland",
    request: { method: "POST", path: "/v1/solutions/kyc-finland/execute" },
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
