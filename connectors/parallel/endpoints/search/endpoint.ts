import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zParallelSearchBody } from "./schema/inputs.ts";

/**
 * POST /v1/search - ranked pages with excerpts.
 *
 * BILLING: $0.001 (`turbo`/`fast`) or $0.005 (`basic`/`advanced`, the
 * vendor default) per request, plus $0.001 per result above 10. The
 * mode-dependent base is a line of $0.001 steps counted 1 or 5.
 */
export default defineEndpoint({
    meta: {
        displayName: "Parallel Search",
        summary:
            "Search the live web and get ranked pages with LLM-ready excerpts.",
        description: "Search the web from short keyword queries plus an " +
            "optional plain-language objective, and get ranked pages with " +
            "URL, title, publish date and the excerpts that matter for the " +
            "objective. Four speed and quality modes, domain and date " +
            "filters, geo-targeting and optional live fetching.",
        docsUrl: "https://docs.parallel.ai/search/search-quickstart",
        categories: ["web-search"],
        notes: [
            "Set `mode: 'fast'` for most agent work: $0.001 instead of the " +
            "$0.005 default ('advanced').",
            "Do not send the raw question as the only search query: put the " +
            "goal in `objective` and 2-3 short keyword queries in " +
            "`search_queries`.",
        ],
    },
    endpoint: "/search",
    request: { method: "POST", path: "/v1/search" },
    input: { schema: { body: zParallelSearchBody } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                request: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.CREDIT,
                    label: "request",
                    description:
                        "$0.001 steps: 1 for turbo or fast, 5 for basic or advanced",
                    consumes: { credit: "default", amount: 0.001 },
                },
                additional_result: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "extra results",
                    description: "results above the 10 included",
                    consumes: { credit: "default", amount: 0.001 },
                },
            },
        },
        estimate: ({ data }) => {
            const mode = data.input.body.mode;
            const above = Math.max(
                0,
                (data.input.body.advanced_settings?.max_results ?? 10) - 10,
            );
            return {
                counts: {
                    request: mode === "turbo" || mode === "fast" ? 1 : 5,
                    ...(above > 0 ? { additional_result: above } : {}),
                },
            };
        },
        evidence: ({ data, utils }) => {
            const mode = data.input.body.mode;
            const above = Math.max(
                0,
                utils.json.len(data.output, "$.results") - 10,
            );
            return {
                counts: {
                    request: mode === "turbo" || mode === "fast" ? 1 : 5,
                    ...(above > 0 ? { additional_result: above } : {}),
                },
            };
        },
    },
});
