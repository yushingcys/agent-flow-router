// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Company Search - QuickEnrich",
        summary:
            "Find companies by name, domain, industry, headcount, revenue, services, or location, and get back their site, LinkedIn, and contact details.",
        description:
            "Find companies by name, domain, industry, headcount, revenue, services, or location, and get back their site, LinkedIn, and contact details. Billed per company returned.",
        docsUrl: "https://getanyapi.com/api/company-search/quickenrich",
        categories: ["company-enrichment"],
        notes: [
            "Send at least one of: companyName, companyDomain, industry, employeeCount, revenue, services, city, country, homePageText, linkedinBio.",
        ],
    },
    endpoint: "/company_search.quickenrich",
    request: { method: "POST", path: "/v1/run/company_search.quickenrich" },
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
            consumes: { credit: "default", amount: 0.0072 },
            label: "results",
        },
        estimate: ({ data }) => ({
            counts: { RESULT: Math.min(data.input.body.limit, 100) },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    100,
                ),
            },
        }),
    },
});
