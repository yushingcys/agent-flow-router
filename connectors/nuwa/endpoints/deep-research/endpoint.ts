import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zDeepResearchBody } from "./schema/inputs.ts";

/**
 * Nuwa Deep Research — synchronous `POST /api/v1/deep-research` returning
 * structured `{ query, summary, facts, sources }`.
 *
 * Billed flat 20 Nuwa credits per call.
 */
export default defineEndpoint({
    meta: {
        displayName: "Nuwa Deep Research",
        summary:
            "Synthesize structured, citation-backed open-web intelligence (summary, facts, sources) for any query.",
        description:
            "Transform a natural-language question (1-2000 characters) into " +
            "structured, citation-backed intelligence from the open web. " +
            "Returns a comprehensive `summary`, bullet-point `facts[]`, and " +
            "cited `sources[]` with titles and URLs in 10-60 seconds. Suited " +
            "for entity profiling, people/company due diligence, competitive " +
            "analysis, and market intelligence. Costs 20 Nuwa credits per call.",
        docsUrl:
            "https://gateway.nuwa.world/docs#tag/deep-research/POST/api/v1/deep-research",
        categories: ["web-search", "people-enrichment"],
        notes: [
            "Synchronous call that typically takes 10-60 seconds.",
            "Costs 20 Nuwa credits per completed query.",
        ],
    },
    endpoint: "/v1/deep-research",
    request: { method: "POST", path: "/api/v1/deep-research" },
    input: { schema: { body: zDeepResearchBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 20 },
            label: "deep research",
            description: "20 Nuwa credits per deep research query",
        },
    },
});
