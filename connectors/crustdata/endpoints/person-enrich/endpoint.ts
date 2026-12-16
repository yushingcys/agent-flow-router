import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zPersonEnrichQueryParams } from "./schema/inputs.ts";

/** GET /screener/person/enrich — enrich founder/executive profiles by LinkedIn URL or email. */
export default defineEndpoint({
    meta: {
        displayName: "Enrich Person",
        summary:
            "Enrich executive or founder profiles by LinkedIn URL or business email with work history, education, and skills.",
        description:
            "Retrieve structured professional profiles from Crustdata using " +
            "comma-separated LinkedIn profile URLs or business email " +
            "addresses: current role and employer, full career timeline, " +
            "education, skills, location, and optional live enrichment " +
            "(`enrich_realtime: true`).",
        docsUrl: "https://docs.crustdata.com/docs/api/person-enrichment",
        categories: ["people-enrichment"],
        notes: [
            "Provide at least one identifier: `linkedin_profile_url` or `business_email`.",
            "Costs 1 Crustdata credit per profile returned from cache, or 5 credits per profile when `enrich_realtime: true`.",
        ],
    },
    endpoint: "/screener/person/enrich",
    request: { method: "GET", path: "/screener/person/enrich" },
    input: { schema: { queryParams: zPersonEnrichQueryParams } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "credits",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: ({ data }) => {
            const q = data.input.queryParams ?? {};
            const raw = q.linkedin_profile_url ?? q.business_email ?? "";
            const n = raw.split(",").filter((s) => s.trim() !== "").length;
            const profiles = n > 0 ? n : 1;
            return {
                counts: {
                    CREDIT: profiles * (q.enrich_realtime ? 5 : 1),
                },
            };
        },
        evidence: ({ data }) => {
            const q = data.input.queryParams ?? {};
            const profiles = Array.isArray(data.output)
                ? data.output.length
                : 1;
            return {
                counts: {
                    CREDIT: profiles * (q.enrich_realtime ? 5 : 1),
                },
            };
        },
    },
});
