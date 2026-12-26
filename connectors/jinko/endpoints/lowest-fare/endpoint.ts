import { defineEndpoint } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/lowest_fare */
export default defineEndpoint({
    meta: {
        displayName: "List Cheapest Fares for a Date",
        summary: "List the cheapest cached fares on one route for fixed dates.",
        description:
            "Up to 100 itineraries, cheapest first, for a known origin, " +
            "destination and date.",
        categories: ["flights"],
        notes: [
            "Cached fares for one adult: confirm price and seats with " +
            "jinko#flight_search before quoting them.",
        ],
    },
    request: { method: "POST", path: "/lowest_fare" },
    input: { schema: { body: zBody } },
});
