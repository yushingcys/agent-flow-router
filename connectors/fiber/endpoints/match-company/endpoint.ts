import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zMatchCompanyBody } from "./schema/inputs.ts";

/** POST /v1/kitchen-sink/company - companies matching what is known. */
export default defineEndpoint({
    meta: {
        displayName: "Match Company",
        summary: "Find up to 10 companies matching a name, domain, LinkedIn " +
            "identifier or location.",
        description:
            "Resolve a company from whatever you know about it: LinkedIn " +
            "slug, URL or organization id, name, domain, headquarters " +
            "location. Returns the best matches first at output.data, " +
            "each with the full company record (industries, headcount, " +
            "funding, technologies, social presence). An identifier or " +
            "domain is far more precise than a bare name, which can " +
            "collide.",
        docsUrl: "https://api.fiber.ai/ai-docs/kitchenSinkCompany.md",
        categories: ["company-enrichment"],
        notes: [
            "2 credits per company returned; no match is free.",
            "Provide at least one of companyIdentifier, companyName or " +
            "companyDomain; companyLocation only helps to disambiguate.",
        ],
    },
    request: { method: "POST", path: "/kitchen-sink/company" },
    input: {
        schema: {
            body: zMatchCompanyBody.extend({
                numCompanies: zMatchCompanyBody.shape.numCompanies.unwrap()
                    .default(1),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "companies",
            consumes: { credit: "default", amount: 2 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.body.numCompanies },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: utils.json.optionalLen(data.output, "$.output.data") ??
                    0,
            },
        }),
    },
});
