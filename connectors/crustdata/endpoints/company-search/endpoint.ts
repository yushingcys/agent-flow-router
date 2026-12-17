import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zCompanySearchBody } from "./schema/inputs.ts";

const shape = zCompanySearchBody.shape;

/** POST /company/search — search companies semantically or with structured filters. */
export default defineEndpoint({
    meta: {
        displayName: "Search Companies",
        summary:
            "Search Crustdata's company database by semantic query or structured filters (funding, headcount, growth, industry, location).",
        description:
            "Search Crustdata's database of 60M+ companies (API `2025-11-01`) " +
            "using a natural-language `search: { query }` and/or composable " +
            "`filters` over headcount, department growth, funding raised, " +
            "industry, geography, and tech stack.",
        docsUrl: "https://docs.crustdata.com/docs/api/company-search",
        categories: ["company-enrichment", "funding-data"],
        notes: [
            "Provide at least one of `search: { query: '...' }` or `filters`.",
            "Base cost is 0.03 credits per company returned (`limit` defaults to 10); actual settlement reads Crustdata's `x-credits-used` header when present.",
        ],
    },
    endpoint: "/company/search",
    request: { method: "POST", path: "/company/search" },
    input: {
        schema: {
            body: zCompanySearchBody.extend({
                limit: shape.limit.unwrap().default(10),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "0.01 credits",
            consumes: { credit: "default", amount: 0.01 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: data.input.body.limit * 3,
            },
        }),
        evidence: ({ data, utils }) => {
            const headerCredits = utils.json.optionalGet(
                data.lifecycle?.state ?? null,
                "$.data.actualCredits",
            );
            if (typeof headerCredits === "number") {
                return { counts: { CREDIT: Math.round(headerCredits * 100) } };
            }
            const count = utils.json.optionalLen(data.output, "$.companies") ??
                0;
            return {
                counts: {
                    CREDIT: count * 3,
                },
            };
        },
    },
});
