import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zCompanyEnrichBody } from "./schema/inputs.ts";

/** POST /company/enrich — enrich companies with funding, headcount, and growth signals. */
export default defineEndpoint({
    meta: {
        displayName: "Enrich Company",
        summary:
            "Enrich companies by domain, name, or LinkedIn URL with funding, headcount growth, web traffic, and job signals.",
        description:
            "Retrieve deep B2B company intelligence from Crustdata (API " +
            "`2025-11-01`) for one or more companies using `domains`, " +
            "`names`, `professional_network_profile_urls`, or " +
            "`crustdata_company_ids`: firmographics, headcount growth, " +
            "funding rounds and investors, web traffic trends, job openings, " +
            "and news signals.",
        docsUrl: "https://docs.crustdata.com/docs/api/company-enrichment",
        categories: [
            "company-enrichment",
            "funding-data",
            "company-news",
        ],
        notes: [
            "Provide exactly one identifier array: `domains`, `names`, `professional_network_profile_urls`, or `crustdata_company_ids`.",
            "Costs 2 base Crustdata credits per matched company (settled from Crustdata's `x-credits-used` header when present).",
        ],
    },
    endpoint: "/company/enrich",
    request: { method: "POST", path: "/company/enrich" },
    input: { schema: { body: zCompanyEnrichBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "credits",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: ({ data }) => {
            const b = data.input.body;
            const list = b.domains ?? b.names ??
                b.professional_network_profile_urls ??
                b.crustdata_company_ids ?? [];
            const companies = list.length > 0 ? list.length : 1;
            return {
                counts: {
                    CREDIT: companies * 2,
                },
            };
        },
        evidence: ({ data, utils }) => {
            const headerCredits = utils.json.optionalGet(
                data.lifecycle?.state ?? null,
                "$.data.actualCredits",
            );
            if (typeof headerCredits === "number") {
                return { counts: { CREDIT: headerCredits } };
            }
            let matches = 0;
            if (Array.isArray(data.output)) {
                for (const item of data.output) {
                    if (
                        item && typeof item === "object" &&
                        Array.isArray((item as { matches?: unknown }).matches)
                    ) {
                        matches += (item as { matches: unknown[] }).matches
                            .length;
                    } else {
                        matches += 1;
                    }
                }
            } else if (data.output && typeof data.output === "object") {
                matches = 1;
            }
            return {
                counts: {
                    CREDIT: matches * 2,
                },
            };
        },
    },
});
