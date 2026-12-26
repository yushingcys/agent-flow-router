import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zSearchCompaniesBody } from "./schema/inputs.ts";

/** POST /v2/search/companies - companies matching structured filters. */
export default defineEndpoint({
    meta: {
        displayName: "Search Companies",
        summary:
            "Search companies by industry, size, location, founding year " +
            "and more.",
        description: "Find companies with structured filters: name, domain, " +
            "industry, specialities, employee count, founding year, " +
            "LinkedIn followers and headquarters location. Filters are " +
            "AND-combined. Returns full company profiles at data.data. " +
            "Size the list first with the free " +
            "/v2/search/companies/count.",
        docsUrl: "https://docs.reversecontact.com/endpoints/search-companies",
        categories: ["company-enrichment"],
        notes: [
            "1 credit per company delivered; an empty page is free.",
            "Unknown values in a closed-vocabulary filter answer 422 with " +
            "suggestions and cost nothing.",
        ],
    },
    request: { method: "POST", path: "/v2/search/companies" },
    input: {
        schema: { body: zSearchCompaniesBody.required({ perPage: true }) },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "companies",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.body.perPage },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: utils.json.optionalLen(data.output, "$.data.data") ?? 0,
            },
        }),
    },
});
