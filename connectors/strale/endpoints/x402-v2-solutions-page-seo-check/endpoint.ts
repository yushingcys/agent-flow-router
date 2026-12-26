import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/page-seo-check/execute, EUR 0.30. */
export default defineEndpoint({
    meta: {
        displayName: "Page SEO Check",
        summary:
            "Is this page technically fit to rank? Metadata, social preview, load performance, and availability in one call.",
        description:
            "Is this page technically fit to rank? Metadata, social preview, load performance, and availability in one call. Bundles: url-health-check, meta-extract, og-image-check, page-speed-test.",
        categories: ["seo"],
    },
    endpoint: "/x402/v2/solutions/page-seo-check",
    request: { method: "POST", path: "/v1/solutions/page-seo-check/execute" },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 30 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.3 },
        },
    },
});
