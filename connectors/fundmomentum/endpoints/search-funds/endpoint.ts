import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zFundSearchQueryParams } from "./schema/inputs.ts";

const shape = zFundSearchQueryParams.shape;

/** GET /v1/funds - deploying venture funds by filter. BILLING: 1 credit
 *  per fund returned. */
export default defineEndpoint({
    meta: {
        displayName: "Search Venture Funds",
        summary:
            "List venture funds that are actively deploying by stage, country, industry or latest close.",
        description: "Search about 1,000 actively deploying venture funds. " +
            "Returns name, slug, country, stages, fund size, industries, " +
            "website and the latest published close. Use `closed_since` for " +
            "funds that just raised, and pass a result's `slug` to the " +
            "other Fund Momentum endpoints.",
        docsUrl: "https://fundmomentum.vc/openapi.json",
        categories: ["funding-data"],
    },
    endpoint: "/funds",
    request: { method: "GET", path: "/v1/funds" },
    input: {
        schema: {
            queryParams: zFundSearchQueryParams.extend({
                // vendor-documented default
                limit: shape.limit.unwrap().default(10),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "funds",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.queryParams.limit },
        }),
        evidence: ({ data, utils }) => ({
            counts: { RESULT: utils.json.len(data.output, "$.results") },
        }),
    },
});
