import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zPersonSearchBody } from "./schema/inputs.ts";

const shape = zPersonSearchBody.shape;

/** POST /screener/persondb/search — search professionals by title, company, seniority, and location. */
export default defineEndpoint({
    meta: {
        displayName: "Search People",
        summary:
            "Search Crustdata's people database by job title, company, seniority, skills, or location.",
        description:
            "Query Crustdata's database of professional profiles using " +
            "composable filter trees over current and past employers, job " +
            "titles, seniority levels, geography, and skills. Useful for " +
            "mapping competitor leadership teams, founders, and key hires.",
        docsUrl: "https://docs.crustdata.com/docs/api/person-search",
        categories: ["people-enrichment"],
        notes: [
            "Billed at 0.03 Crustdata credits per person profile returned (`limit` defaults to 25).",
            "Empty result pages settle at 0 credits.",
        ],
    },
    endpoint: "/screener/persondb/search",
    request: { method: "POST", path: "/screener/persondb/search" },
    input: {
        schema: {
            body: zPersonSearchBody.extend({
                limit: shape.limit.unwrap().default(25),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "profiles returned",
            consumes: { credit: "default", amount: 0.03 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.body.limit },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: utils.json.optionalLen(data.output, "$.profiles") ?? 0,
            },
        }),
    },
});
