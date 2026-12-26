import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zEnrichCompanyBody } from "./schema/inputs.ts";

/** POST /v2/enrich/companies - a company from its domain. */
export default defineEndpoint({
    meta: {
        displayName: "Enrich Company",
        summary: "Turn a company domain into a full company profile.",
        description:
            "Resolve a company from its website domain. Returns the full " +
            "profile under data.company: name, LinkedIn URL and ids, " +
            "tagline, industry, employee count and range, followers, " +
            "website, specialities and locations. If you already have the " +
            "LinkedIn URL, /v2/fetch/companies is cheaper.",
        docsUrl: "https://docs.reversecontact.com/endpoints/enrich-company",
        categories: ["company-enrichment"],
        notes: [
            "5 credits when a company is found, full profile included; a " +
            "miss (404) is free.",
            "data.isFullProfile is false when only identity and headline " +
            "metrics could be returned.",
        ],
    },
    request: { method: "POST", path: "/v2/enrich/companies" },
    input: { schema: { body: zEnrichCompanyBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "companies found",
            description: "a company matched, full profile included",
            consumes: { credit: "default", amount: 5 },
        },
        estimate: () => ({ counts: { RESULT: 1 } }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: utils.json.optionalGet(data.output, "$.data.company")
                    ? 1
                    : 0,
            },
        }),
    },
});
