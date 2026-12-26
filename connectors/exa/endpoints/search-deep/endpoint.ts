import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zExaSearchDeepBody } from "./schema/inputs.ts";

/**
 * Exa `/search/deep` — multi-step deep web search (`POST /search` with
 * `type: "deep"` pinned). $0.012 base fee covering the first 10 results +
 * $0.001 per extra result above 10; settled by provider `consolidate` from
 * `costDollars.total`.
 */
export default defineEndpoint({
    meta: {
        displayName: "Search Web in Depth",
        summary:
            "Research a question across several searches, with JSON output.",
        description: "Multi-step agentic web search (`type: 'deep'`) that " +
            "expands a complex question into several targeted sub-searches, " +
            "inspects candidate pages, and optionally synthesizes " +
            "structured JSON matching `outputSchema` with grounded " +
            "citations. Base fee is $0.012 per call (first 10 results " +
            "included) plus $0.001 per extra result above 10.",
        docsUrl: "https://exa.ai/docs/reference/search",
        categories: ["web-search", "ai-search"],
    },
    endpoint: "/search/deep",
    request: { method: "POST", path: "/search" },
    timeouts: { requestMs: 60_000, runMs: 60_000 },
    input: {
        schema: {
            body: zExaSearchDeepBody.extend({
                numResults: zExaSearchDeepBody.shape.numResults.unwrap()
                    .default(10),
                moderation: zExaSearchDeepBody.shape.moderation.unwrap()
                    .default(false),
            }),
        },
        toRequest: ({ data, utils }) => ({
            ...data.input,
            body: utils.json.merge(
                utils.json.pluck(data.input.body ?? {}, "$.stream").rest,
                { type: "deep" },
            ),
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    consumes: { credit: "default", amount: 0.012 },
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
