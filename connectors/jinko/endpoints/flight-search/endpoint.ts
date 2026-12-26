import { defineEndpoint } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/flight_search */
export default defineEndpoint({
    meta: {
        displayName: "Search Flights",
        summary:
            "Price a flight route live and get bookable fares, or re-price one " +
            "known offer.",
        description:
            "Live fares with baggage, change and refund rules. Add a fare's " +
            "`trip_item_token` to a trip with jinko#trip to book it. Send " +
            "origin, destination and departure_date to search, or only " +
            "offer_token to re-price a cached offer.",
        categories: ["flights"],
        notes: [
            "Send origin, destination and departure_date, or offer_token alone.",
            "A fare can be booked until its `expires_at`, at most 75 minutes " +
            "after the search.",
        ],
    },
    request: { method: "POST", path: "/flight_search" },
    input: { schema: { body: zBody } },
    timeouts: { requestMs: 70_000, runMs: 75_000 },
});
