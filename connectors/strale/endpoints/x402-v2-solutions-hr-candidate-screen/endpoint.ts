import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/hr-candidate-screen/execute, EUR 0.80. */
export default defineEndpoint({
    meta: {
        displayName: "HR Candidate Screening",
        summary:
            "Screen a job candidate: parse their resume, validate their email and phone, and run sanctions and PEP checks. Returns structured candidate data with verification status.",
        description:
            "Screen a job candidate: parse their resume, validate their email and phone, and run sanctions and PEP checks. Returns structured candidate data with verification status. Bundles: resume-parse, email-validate, phone-validate, sanctions-check, pep-check.",
        categories: ["people-enrichment"],
    },
    endpoint: "/x402/v2/solutions/hr-candidate-screen",
    request: {
        method: "POST",
        path: "/v1/solutions/hr-candidate-screen/execute",
    },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 80 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.8 },
        },
    },
});
