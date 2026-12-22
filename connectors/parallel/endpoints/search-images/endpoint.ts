import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zParallelImagesBody } from "./schema/inputs.ts";

/**
 * POST /v1/images/search - images across the web.
 *
 * BILLING: $0.001 per request in `fast` mode, $0.005 in `advanced` (the
 * vendor default), counted in $0.001 steps. Result count is free.
 */
export default defineEndpoint({
    meta: {
        displayName: "Parallel Image Search",
        summary: "Find images on the web from keywords and a description.",
        description: "Find images from keyword queries and an optional " +
            "plain-language objective. Returns each image's direct URL, the " +
            "page it appears on for attribution, and its size when known.",
        docsUrl:
            "https://docs.parallel.ai/image-search/image-search-quickstart",
        categories: ["image-search"],
        notes: [
            "Set `mode: 'fast'` to pay $0.001 instead of the $0.005 default.",
        ],
    },
    endpoint: "/images/search",
    request: { method: "POST", path: "/v1/images/search" },
    input: { schema: { body: zParallelImagesBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "request",
            description: "$0.001 steps: 1 for fast, 5 for advanced",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: ({ data }) => ({
            counts: { CREDIT: data.input.body.mode === "fast" ? 1 : 5 },
        }),
        evidence: ({ data }) => ({
            counts: { CREDIT: data.input.body.mode === "fast" ? 1 : 5 },
        }),
    },
});
