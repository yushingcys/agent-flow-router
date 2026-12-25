import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/kyb-complete-us/execute, EUR 2.50. */
export default defineEndpoint({
    meta: {
        displayName: "KYB Complete - United States",
        summary:
            "Comprehensive verification of a US company. Full compliance check including an SEC filer lookup with filing dates (SEC data does not show legal status), sanctions screening, PEP screening of a contact person you name, adverse media search, digital presence analysis, and a plain-language risk narrative.",
        description:
            "Comprehensive verification of a US company. Full compliance check including an SEC filer lookup with filing dates (SEC data does not show legal status), sanctions screening, PEP screening of a contact person you name, adverse media search, digital presence analysis, and a plain-language risk narrative. Bundles: us-company-data, lei-lookup, gleif-l2-ubo-lookup, sanctions-check, pep-check, adverse-media-check, domain-reputation, whois-lookup, ssl-check, dns-lookup, email-validate, risk-narrative-generate.",
        categories: ["compliance", "company-enrichment"],
    },
    endpoint: "/x402/v2/solutions/kyb-complete-us",
    request: { method: "POST", path: "/v1/solutions/kyb-complete-us/execute" },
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
