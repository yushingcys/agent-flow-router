import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zPersonIdentifyBody } from "./schema/inputs.ts";

/** POST /person/identify — resolve emails or social/research/dev URLs to Crustdata person records. */
export default defineEndpoint({
    meta: {
        displayName: "Identify Person",
        summary:
            "Resolve emails or LinkedIn, GitHub, and Google Scholar URLs to Crustdata person IDs and basic profiles.",
        description:
            "Lightweight entity resolution for people (API `2025-11-01`): " +
            "map up to 25 emails, LinkedIn URLs, GitHub/developer URLs, " +
            "Google Scholar/research URLs, or social handles to canonical " +
            "`crustdata_person_id` records with confidence scores and basic " +
            "profile handles before running deeper enrichment.",
        docsUrl: "https://docs.crustdata.com/docs/api/person-identify",
        categories: ["people-enrichment"],
        notes: [
            "Provide exactly one identifier array per request (up to 25 items).",
            "Costs 1 credit per identifier that resolves to a person; unmatched identifiers and `crustdata_person_ids` lookups are free. Settled from `x-credits-used` when present.",
        ],
    },
    endpoint: "/person/identify",
    request: { method: "POST", path: "/person/identify" },
    input: { schema: { body: zPersonIdentifyBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "credits",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: ({ data }) => {
            const b = data.input.body;
            const paid = b.emails ?? b.business_emails ??
                b.professional_network_profile_urls ??
                b.research_profile_urls ?? b.social_platform_profile_urls ??
                b.dev_platform_profile_urls;
            if (paid === undefined && b.crustdata_person_ids !== undefined) {
                return { counts: { CREDIT: 0 } };
            }
            const count = paid !== undefined && paid.length > 0
                ? paid.length
                : 1;
            return { counts: { CREDIT: count } };
        },
        evidence: ({ data, utils }) => {
            const headerCredits = utils.json.optionalGet(
                data.lifecycle?.state ?? null,
                "$.data.actualCredits",
            );
            if (typeof headerCredits === "number") {
                return { counts: { CREDIT: Math.round(headerCredits) } };
            }
            const idsOnly = utils.json.optionalGet(
                data.input.body ?? {},
                "$.crustdata_person_ids",
            );
            if (Array.isArray(idsOnly)) {
                return { counts: { CREDIT: 0 } };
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
            return { counts: { CREDIT: matched } };
        },
    },
});
