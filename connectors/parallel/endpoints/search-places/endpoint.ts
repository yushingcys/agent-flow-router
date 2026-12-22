import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zParallelPlacesBody } from "./schema/inputs.ts";

/**
 * POST /v1/places/search - local businesses and points of interest.
 *
 * BILLING: $0.001 per request in `fast` mode, $0.005 in `advanced` (the
 * vendor default), counted in $0.001 steps. Result count is free.
 */
export default defineEndpoint({
    meta: {
        displayName: "Parallel Place Search",
        summary:
            "Find restaurants, shops and other places near a location, with opening hours.",
        description: "Find local businesses and points of interest near a " +
            "city, address, landmark or coordinates. Returns name, address, " +
            "phone, website, coordinates, distance, rating tier, price " +
            "level, weekly opening hours and whether the place is open now.",
        docsUrl:
            "https://docs.parallel.ai/place-search/place-search-quickstart",
        categories: ["maps"],
        notes: [
            "Ratings are tiers ('fair' to 'excellent'), not a number.",
            "Set `mode: 'fast'` to pay $0.001 instead of the $0.005 default.",
        ],
    },
    endpoint: "/places/search",
    request: { method: "POST", path: "/v1/places/search" },
    input: { schema: { body: zParallelPlacesBody } },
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
