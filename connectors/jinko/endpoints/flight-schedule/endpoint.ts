import { defineEndpoint } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/flight_schedule */
export default defineEndpoint({
    meta: {
        displayName: "List Scheduled Flights",
        summary:
            "List the flights seen on a route for an exact date, without " +
            "prices.",
        description:
            "Carriers, segments and stops of the one-way trips or round-trip " +
            "pairings that fare searches have observed.",
        categories: ["flights"],
        notes: [
            "A listed flight was seen in a fare search: it is not a promise " +
            "that it can be booked.",
        ],
    },
    request: { method: "POST", path: "/flight_schedule" },
    input: { schema: { body: zBody } },
});
