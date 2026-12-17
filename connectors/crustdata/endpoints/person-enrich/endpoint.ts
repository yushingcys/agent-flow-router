import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zPersonEnrichBody } from "./schema/inputs.ts";

/** POST /person/enrich — enrich founder/executive profiles by LinkedIn URL or Crustdata ID. */
export default defineEndpoint({
    meta: {
        displayName: "Enrich Person",
        summary:
            "Enrich executive or founder profiles by LinkedIn URL or Crustdata ID with work history, education, and skills.",
        description:
            "Retrieve structured professional profiles from Crustdata (API " +
            "`2025-11-01`) using `professional_network_profile_urls` or " +
            "`crustdata_person_ids`: current role and employer, full career " +
            "timeline, education, skills, location, and optional contact " +
            "fields.",
        docsUrl: "https://docs.crustdata.com/docs/api/person-enrichment",
        categories: ["people-enrichment"],
        notes: [
            "Provide exactly one identifier array: `professional_network_profile_urls` or `crustdata_person_ids`.",
            "Costs 1 base Crustdata credit per matched profile (settled from Crustdata's `x-credits-used` header when present).",
        ],
    },
    endpoint: "/person/enrich",
    request: { method: "POST", path: "/person/enrich" },
    input: { schema: { body: zPersonEnrichBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "credits",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: ({ data }) => {
            const b = data.input.body;
            const list = b.professional_network_profile_urls ??
                b.crustdata_person_ids ?? [];
            const profiles = list.length > 0 ? list.length : 1;
            return {
                counts: {
                    CREDIT: profiles,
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
                    CREDIT: matches,
                },
            };
        },
    },
});
