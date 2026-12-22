import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zParallelHotelsBody } from "./schema/inputs.ts";

/** POST /v1/hotels/search - stays with nightly rates per seller. BILLING:
 *  $0.005 per request, up to 40 results included. */
export default defineEndpoint({
    meta: {
        displayName: "Parallel Hotel Search",
        summary:
            "Search hotels and vacation rentals with nightly rates from each seller.",
        description: "Search hotels and vacation rentals near a place for " +
            "your dates. Returns each property with address, star class, " +
            "rating tier, amenities, photos and every seller's nightly and " +
            "total price with a link. Filter by price, rating, star class, " +
            "property type and free cancellation.",
        docsUrl:
            "https://docs.parallel.ai/hotel-search/hotel-search-quickstart",
        categories: ["hotels"],
        notes: [
            "Price filters apply to the nightly rate before taxes and fees.",
            "Photo URLs can expire: do not store them.",
            "This only searches: booking happens on the linked site.",
        ],
    },
    endpoint: "/hotels/search",
    request: { method: "POST", path: "/v1/hotels/search" },
    input: { schema: { body: zParallelHotelsBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.005 },
        },
    },
});
