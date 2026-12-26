import { defineEndpoint } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/car_search */
export default defineEndpoint({
    meta: {
        displayName: "Search Rental Cars",
        summary:
            "Search live rental car offers at an airport, place or coordinates.",
        description:
            "Bookable cars with price, inclusions, branch and cancellation " +
            "terms. Add an offer's `trip_item_token` to a trip with jinko#trip " +
            "to book it.",
        categories: ["car-rentals"],
        notes: [
            "An unclear place answers `candidates` instead of offers: search " +
            "again with one of them.",
        ],
    },
    request: { method: "POST", path: "/car_search" },
    input: { schema: { body: zBody } },
    timeouts: { requestMs: 70_000, runMs: 75_000 },
});
