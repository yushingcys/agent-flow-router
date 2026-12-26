import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { searchNotes, zCompanySearchBody } from "../../schema/search.ts";

/** POST /company/search billed as the Company Premium product (provider docs). */
export default defineEndpoint({
    meta: {
        displayName: "Company Premium Search",
        summary:
            "Build a list of companies with exact filters or SQL (Company Premium fields).",
        description:
            "Search Data Legion companies with structured filters, a SQL WHERE clause or an Elasticsearch query, and get full records back in a stable order with a total count and a cursor. Each record carries firmographics plus headcount by month, hires, departures, growth, turnover and tenure, split by job function and seniority.",
        docsUrl: "https://www.datalegion.ai/docs/api-reference/company-search",
        categories: ["company-enrichment"],
        notes: [
            ...searchNotes,
            "The API key's account must hold the Company Premium product: the " +
            "response carries that account product's fields and draws " +
            "its credits.",
        ],
    },
    endpoint: "/company/search/premium",
    request: { method: "POST", path: "/company/search" },
    input: { schema: { body: zCompanySearchBody.required({ limit: true }) } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "records returned",
            consumes: { credit: "company_premium", amount: 1 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.body.limit },
        }),
    },
});
