import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zParallelEntitySearchBody } from "./schema/inputs.ts";

const shape = zParallelEntitySearchBody.shape;

/**
 * POST /v1beta/findall/entity-search - people or companies from a sentence.
 *
 * BILLING: $0.005 per request with 100 results included, then $0.00005 per
 * result above 100 (the counting rule lives in the quantities fns).
 */
export default defineEndpoint({
    meta: {
        displayName: "Parallel Entity Search",
        summary: "Find people or companies from a plain-English description.",
        description: "Describe the people or companies you want and get a " +
            "ranked list in seconds, each with name, canonical URL and a " +
            "short description. Good for building a first list to enrich " +
            "elsewhere: it returns no emails or phone numbers.",
        docsUrl: "https://docs.parallel.ai/findall-api/entity-search",
        categories: ["people-enrichment", "company-enrichment"],
        notes: [
            "Results are ranked matches, not verified ones: check them " +
            "before outreach.",
        ],
    },
    endpoint: "/entity-search",
    request: { method: "POST", path: "/v1beta/findall/entity-search" },
    input: {
        schema: {
            body: zParallelEntitySearchBody.extend({
                // vendor-documented default
                match_limit: shape.match_limit.unwrap().default(100),
            }),
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    label: "base fee",
                    description: "includes the first 100 results",
                    consumes: { credit: "default", amount: 0.005 },
                },
                additional_result: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "extra results",
                    description: "results above the 100 included",
                    consumes: { credit: "default", amount: 0.00005 },
                },
            },
        },
        estimate: ({ data }) => {
            const above = Math.max(0, data.input.body.match_limit - 100);
            return {
                counts: { ...(above > 0 ? { additional_result: above } : {}) },
            };
        },
        evidence: ({ data, utils }) => {
            const above = Math.max(
                0,
                utils.json.len(data.output, "$.entities") - 100,
            );
            return {
                counts: { ...(above > 0 ? { additional_result: above } : {}) },
            };
        },
    },
});
