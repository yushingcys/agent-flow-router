import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/kyb-complete-no/execute, EUR 2.50. */
export default defineEndpoint({
    meta: {
        displayName: "KYB Complete - Norway",
        summary:
            "Comprehensive verification of a Norwegian company. Full compliance check including registry verification, sanctions screening, PEP screening of up to 5 company officers and of any contact person you name, adverse media search, digital presence analysis, and a plain-language risk narrative.",
        description:
            "Comprehensive verification of a Norwegian company. Full compliance check including registry verification, sanctions screening, PEP screening of up to 5 company officers and of any contact person you name, adverse media search, digital presence analysis, and a plain-language risk narrative. Bundles: norwegian-company-data, vat-validate, lei-lookup, gleif-l2-ubo-lookup, sanctions-check, pep-check, adverse-media-check, officer-pep-screen, domain-reputation, whois-lookup, ssl-check, dns-lookup, email-validate, no-bankruptcy-check, risk-narrative-generate.",
        categories: ["compliance", "company-enrichment"],
    },
    endpoint: "/x402/v2/solutions/kyb-complete-no",
    request: { method: "POST", path: "/v1/solutions/kyb-complete-no/execute" },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 250 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 2.5 },
        },
    },
});
