import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zPersonSearchBody } from "./schema/inputs.ts";

const shape = zPersonSearchBody.shape;

/** POST /person/search — search professionals semantically or by structured filters. */
export default defineEndpoint({
    meta: {
        displayName: "Search People",
        summary:
            "Search Crustdata's people database by natural-language query or structured filters (job title, company, seniority, skills, location).",
        description:
            "Query Crustdata's database of professional profiles (API " +
            "`2025-11-01`) using a natural-language `search: { query }` " +
            "and/or composable `filters` over current and past employers, job " +
            "titles, seniority levels, geography, and skills.",
        docsUrl: "https://docs.crustdata.com/docs/api/person-search",
        categories: ["people-enrichment"],
        notes: [
            "Provide at least one of `search: { query: '...' }` or `filters`.",
            "Base cost is 0.03 credits per profile returned (`limit` defaults to 10); actual settlement reads Crustdata's `x-credits-used` header when present.",
        ],
    },
    endpoint: "/person/search",
    request: { method: "POST", path: "/person/search" },
    input: {
        schema: {
            body: zPersonSearchBody.extend({
                limit: shape.limit.unwrap().default(10),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "0.01 credits",
            consumes: { credit: "default", amount: 0.01 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: data.input.body.limit * 3,
            },
        }),
        evidence: ({ data, utils }) => {
            const headerCredits = utils.json.optionalGet(
                data.lifecycle?.state ?? null,
                "$.data.actualCredits",
            );
            if (typeof headerCredits === "number") {
                return { counts: { CREDIT: Math.round(headerCredits * 100) } };
            }
            const count = utils.json.optionalLen(data.output, "$.profiles") ??
                0;
            return {
                counts: {
                    CREDIT: count * 3,
                },
            };
        },
    },
});
