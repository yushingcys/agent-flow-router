import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zJobSearchBody } from "./schema/inputs.ts";

const shape = zJobSearchBody.shape;

/** POST /job/search — search indexed job listings with company firmographic filters. */
export default defineEndpoint({
    meta: {
        displayName: "Search Job Postings",
        summary:
            "Find job postings by role, company, place, or technology, or just count them.",
        description: "Search Crustdata's indexed job postings dataset (API " +
            "`2025-11-01`) with structured filters over role title, " +
            "category, workplace type (Remote/Hybrid/On-site), location, " +
            "date added, and 350+ employer firmographic and funding filters. " +
            "Pass `limit: 0` to get `total_count` only at zero credit cost.",
        docsUrl: "https://docs.crustdata.com/docs/api/job-search",
        categories: ["jobs", "company-enrichment"],
        notes: [
            "Costs 0.03 credits per job listing returned (`limit` defaults to 20); `limit: 0` returns `total_count` at 0 credits. Settled from `x-credits-used` when present.",
        ],
    },
    endpoint: "/job/search",
    request: { method: "POST", path: "/job/search" },
    input: {
        schema: {
            body: zJobSearchBody.extend({
                limit: shape.limit.unwrap().default(20),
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
            const count =
                utils.json.optionalLen(data.output, "$.job_listings") ?? 0;
            return {
                counts: {
                    CREDIT: count * 3,
                },
            };
        },
    },
});
