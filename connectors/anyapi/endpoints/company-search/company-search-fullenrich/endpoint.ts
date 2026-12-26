// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Search - FullEnrich",
        summary:
            "Build an account list from FullEnrich by name, domain, industry, specialty, ownership type, headcount, founding year and headquarters, with full firmographics and every office on each row.",
        description:
            "Build an account list from FullEnrich by name, domain, industry, specialty, ownership type, headcount, founding year and headquarters, with full firmographics and every office on each row. Billed per company returned.",
        docsUrl: "https://getanyapi.com/api/company-search/fullenrich",
        categories: ["company-enrichment"],
        notes: ["Send at least one filter."],
    },
    endpoint: "/company_search.fullenrich",
    request: { method: "POST", path: "/v1/run/company_search.fullenrich" },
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
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.0252 },
            label: "results",
        },
        estimate: ({ data }) => ({
            counts: {
                RESULT: Math.min(data.input.body.limit, 100) *
                    (data.input.body.pages ?? 1),
            },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    100 * (data.input.body.pages ?? 1),
                ),
            },
        }),
    },
});
