import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zCompanyIdentifyBody } from "./schema/inputs.ts";

/** POST /company/identify — resolve company names, domains, or LinkedIn URLs to Crustdata company IDs. */
export default defineEndpoint({
    meta: {
        displayName: "Identify Company",
        summary:
            "Resolve company domains, names, or LinkedIn URLs to Crustdata company IDs and confidence-ranked matches.",
        description:
            "Lightweight company entity resolution (API `2025-11-01`): map " +
            "up to 25 domains, company names, LinkedIn company URLs, or " +
            "Crustdata IDs to ranked candidate companies with " +
            "`crustdata_company_id`, `confidence_score`, and core identity " +
            "fields at 0.2 credits per matched identifier — 10x cheaper than " +
            "full company enrichment.",
        docsUrl: "https://docs.crustdata.com/docs/api/company-identify",
        categories: ["company-enrichment"],
        notes: [
            "Provide exactly one identifier array: `domains`, `names`, `professional_network_profile_urls`, or `crustdata_company_ids` (up to 25 items).",
            "Costs 0.2 credits per identifier that matches at least one company; unmatched identifiers are free. Settled from `x-credits-used` when present.",
        ],
    },
    endpoint: "/company/identify",
    request: { method: "POST", path: "/company/identify" },
    input: { schema: { body: zCompanyIdentifyBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "0.01 credits",
            consumes: { credit: "default", amount: 0.01 },
        },
        estimate: ({ data }) => {
            const b = data.input.body;
            const list = b.domains ?? b.names ??
                b.professional_network_profile_urls ??
                b.crustdata_company_ids ?? [];
            const companies = list.length > 0 ? list.length : 1;
            return { counts: { CREDIT: companies * 20 } };
        },
        evidence: ({ data, utils }) => {
            const headerCredits = utils.json.optionalGet(
                data.lifecycle?.state ?? null,
                "$.data.actualCredits",
            );
            if (typeof headerCredits === "number") {
                return { counts: { CREDIT: Math.round(headerCredits * 100) } };
            }
            let matched = 0;
            if (Array.isArray(data.output)) {
                for (const item of data.output) {
                    const count = utils.json.optionalLen(item, "$.matches");
                    if (count !== undefined && count > 0) {
                        matched += 1;
                    }
                }
            }
            return { counts: { CREDIT: matched * 20 } };
        },
    },
});
