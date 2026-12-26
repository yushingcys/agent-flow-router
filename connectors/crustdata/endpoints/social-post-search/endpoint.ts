import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zSocialPostSearchBody } from "./schema/inputs.ts";

const shape = zSocialPostSearchBody.shape;

/** POST /social_post/search — search indexed LinkedIn / professional social posts. */
export default defineEndpoint({
    meta: {
        displayName: "Search LinkedIn Posts",
        summary:
            "Find LinkedIn posts by keyword, author, company, date, or engagement.",
        description:
            "Search Crustdata's indexed professional-network social post " +
            "dataset (API `2025-11-01`) with structured filters over post " +
            "text, hashtags, post type, author (`actor.*` person or company " +
            "page), engagement counts, reactors, comments, and resolved " +
            "entity mentions. Pass `limit: 0` to get `total_count` only at " +
            "zero credit cost.",
        docsUrl: "https://docs.crustdata.com/docs/api/social-post-search",
        categories: ["linkedin", "company-news"],
        notes: [
            "Costs 0.5 credits per post returned (`limit` defaults to 20); `limit: 0` returns `total_count` at 0 credits. Settled from `x-credits-used` when present.",
        ],
    },
    endpoint: "/social_post/search",
    request: { method: "POST", path: "/social_post/search" },
    input: {
        schema: {
            body: zSocialPostSearchBody.extend({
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
                CREDIT: data.input.body.limit * 50,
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
            const count = utils.json.optionalLen(data.output, "$.posts") ?? 0;
            return {
                counts: {
                    CREDIT: count * 50,
                },
            };
        },
    },
});
