import { defineEndpoint } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/hotel_search */
export default defineEndpoint({
    meta: {
        displayName: "Search Hotels",
        summary:
            "Search live hotel availability and room rates for a city, area or " +
            "named hotel.",
        description:
            "Bookable rates with board, cancellation terms and taxes, filtered " +
            "by stars, guest score, budget, chain and facilities. Add an " +
            "offer's `trip_item_token` to a trip with jinko#trip to book it.",
        categories: ["hotels"],
        notes: [
            "A new search needs checkin, checkout and one place: city_name with " +
            "country_code, coordinates, hotel_name, hotel_ids or query.",
            "While `has_more` is true send `next_handle` alone, even after an " +
            "empty page. Every page is a new call.",
        ],
    },
    request: { method: "POST", path: "/hotel_search" },
    input: { schema: { body: zBody } },
    timeouts: { requestMs: 70_000, runMs: 75_000 },
});
