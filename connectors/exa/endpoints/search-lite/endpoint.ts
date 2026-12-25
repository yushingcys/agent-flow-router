import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zExaSearchLiteBody } from "./schema/inputs.ts";

/**
 * Exa `/search/lite` — low-cost, ~200 ms web search (`POST /search` with
 * `type: "lite"` pinned). $0.004 base fee covering the first 10 results +
 * $0.001 per extra result above 10; settled by provider `consolidate` from
 * `costDollars.total`.
 */
export default defineEndpoint({
    meta: {
        displayName: "Search Web Quickly",
        summary: "Run a fast, low-cost web search for agent loops.",
        description: "Low-latency (~200 ms), token-efficient Exa web search " +
            "(`type: 'lite'`) backed by Exa's cached index — built for " +
            "tight agent loops, voice agents, and high-volume retrieval. " +
            "Includes up to 10 results with optional cached page text or " +
            "highlights at $0.004 per call ($0.001 per result above 10). " +
            "Use Exa Search or Search Web in Depth when you need live " +
            "subpage crawling, per-page LLM summaries, or multi-step " +
            "query expansion.",
        docsUrl: "https://exa.ai/docs/reference/search",
        categories: ["web-search"],
        notes: [
            "Lite search serves cached page text and highlights; per-page LLM summaries and subpage crawling are not supported on Lite.",
        ],
    },
    endpoint: "/search/lite",
    request: { method: "POST", path: "/search" },
    input: {
        schema: {
            body: zExaSearchLiteBody.extend({
                numResults: zExaSearchLiteBody.shape.numResults.unwrap()
                    .default(10),
                moderation: zExaSearchLiteBody.shape.moderation.unwrap()
                    .default(false),
            }),
        },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.merge(
                utils.json.pluck(data.input.body ?? {}, "$.stream").rest,
                { type: "lite" },
            ),
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    consumes: { credit: "default", amount: 0.004 },
                    label: "base fee",
                    description: "base fee — includes the first 10 results",
                },
                additional_result: {
                    kind: UsageModelKind.PER_UNIT,
                    consumes: { credit: "default", amount: 0.001 },
                    unit: Unit.RESULT,
                    label: "extra results",
                    description:
                        "results above the 10 included in the base fee",
                },
            },
        },
        estimate: ({ data }) => {
            const above = Math.max(0, data.input.body.numResults - 10);
            return {
                counts: {
                    ...(above > 0 ? { "additional_result": above } : {}),
                },
            };
        },
        evidence: ({ data, utils }) => {
            const results = utils.json.len(data.output, "$.results");
            const above = Math.max(0, results - 10);
            return {
                counts: {
                    ...(above > 0 ? { "additional_result": above } : {}),
                },
            };
        },
    },
});
