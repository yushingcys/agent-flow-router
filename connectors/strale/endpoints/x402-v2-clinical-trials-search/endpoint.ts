import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `clinical-trials-search`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "Clinical Trials Search",
        summary:
            "Search registered trials on ClinicalTrials.gov: phase, recruitment status, conditions, interventions, enrolment, sponsor and dates.",
        description:
            "Search registered trials on ClinicalTrials.gov: phase, recruitment status, conditions, interventions, enrolment, sponsor and dates. Source: ClinicalTrials.gov API v2 (U.S. National Library of Medicine).",
        categories: ["academic-search"],
    },
    endpoint: "/x402/v2/clinical-trials-search",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "clinical-trials-search",
                inputs: data.input.body ?? {},
                max_price_cents: 3,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.03 },
        },
    },
});
