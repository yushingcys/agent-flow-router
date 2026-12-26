// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Search - Crustdata",
        summary:
            "Search companies by structured filters with cursor pagination.",
        description:
            "Search companies by structured filters with cursor pagination.",
        docsUrl: "https://getanyapi.com/api/company-search/crustdata",
        categories: ["company-enrichment"],
    },
    endpoint: "/company_search.crustdata",
    request: { method: "POST", path: "/v1/run/company_search.crustdata" },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(10),
            }),
            queryParams: zQuery,
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                pages: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.PAGE,
                    consumes: { credit: "default", amount: 0.0012 },
                    label: "pages",
                },
                results: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.00144 },
                    label: "results",
                },
            },
        },
        estimate: ({ data }) => ({
            counts: {
                pages: data.input.body.pages ?? 1,
                results: Math.min(data.input.body.limit, 250) *
                    (data.input.body.pages ?? 1),
            },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                pages: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
                results: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    250 * (data.input.body.pages ?? 1),
                ),
            },
        }),
    },
});
