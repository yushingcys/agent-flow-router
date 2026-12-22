import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zParallelFlightsBody } from "./schema/inputs.ts";

/** POST /v1/flights/search - itineraries with live fares. BILLING: $0.005
 *  per request, up to 20 results included. */
export default defineEndpoint({
    meta: {
        displayName: "Parallel Flight Search",
        summary:
            "Search one-way and round-trip flights with live fares and booking links.",
        description: "Search flights between two airports or cities. Returns " +
            "each itinerary with airline, flight numbers, local times, " +
            "stops, layovers, duration, total fare for all travelers and a " +
            "link to the airline. Filter by cabin, stops, price, airline, " +
            "duration and departure or arrival hours.",
        docsUrl:
            "https://docs.parallel.ai/flight-search/flight-search-quickstart",
        categories: ["flights"],
        notes: [
            "Prices are the total for all travelers, and for a round trip " +
            "cover both legs.",
            "Round trips keep both legs on one airline. For the cheapest mix " +
            "of airlines, search each direction one way.",
            "This only searches: booking happens on the linked site.",
        ],
    },
    endpoint: "/flights/search",
    request: { method: "POST", path: "/v1/flights/search" },
    input: { schema: { body: zParallelFlightsBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.005 },
        },
    },
});
