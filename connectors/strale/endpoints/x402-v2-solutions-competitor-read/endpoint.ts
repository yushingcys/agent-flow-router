import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/competitor-read/execute, EUR 0.20. */
export default defineEndpoint({
    meta: {
        displayName: "Competitor Read",
        summary:
            "What is this competitor running, and how do they present themselves? Tech stack, page metadata, and social preview in one call.",
        description:
            "What is this competitor running, and how do they present themselves? Tech stack, page metadata, and social preview in one call. Bundles: tech-stack-detect, meta-extract, og-image-check.",
        categories: ["company-enrichment", "seo"],
    },
    endpoint: "/x402/v2/solutions/competitor-read",
    request: { method: "POST", path: "/v1/solutions/competitor-read/execute" },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 20 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.2 },
        },
    },
});
