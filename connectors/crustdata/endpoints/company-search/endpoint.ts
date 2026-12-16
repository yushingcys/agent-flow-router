import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zCompanySearchBody } from "./schema/inputs.ts";

const shape = zCompanySearchBody.shape;

/** POST /screener/companydb/search — screen companies by growth, funding, headcount, and industry. */
export default defineEndpoint({
    meta: {
        displayName: "Search Companies",
        summary:
            "Search Crustdata's company database using structured filters (funding, headcount, growth, industry, location).",
        description:
            "Screen Crustdata's database of 60M+ companies using composable " +
            "filter trees (`op: 'and' | 'or'`, `conditions`) over headcount, " +
            "department growth, total funding raised, investor stage, " +
            "industry, geography, and tech stack. Ideal for building " +
            "competitive landscapes and market maps.",
        docsUrl: "https://docs.crustdata.com/docs/api/company-search",
        categories: ["company-enrichment", "funding-data"],
        notes: [
            "Billed at 0.03 Crustdata credits per company result returned (`limit` defaults to 25).",
            "Empty result pages settle at 0 credits.",
        ],
    },
    endpoint: "/screener/companydb/search",
    request: { method: "POST", path: "/screener/companydb/search" },
    input: {
        schema: {
            body: zCompanySearchBody.extend({
                limit: shape.limit.unwrap().default(25),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "companies returned",
            consumes: { credit: "default", amount: 0.03 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.body.limit },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: utils.json.optionalLen(data.output, "$.companies") ?? 0,
            },
        }),
    },
});
