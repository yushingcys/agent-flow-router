import { defineEndpoint } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/flight_calendar */
export default defineEndpoint({
    meta: {
        displayName: "Find Lowest Fares",
        summary:
            "List the cheapest cached fares on a route across a range of dates.",
        description:
            "The cheapest itineraries over the whole date range, sorted by " +
            "price. Use jinko#find_dates to see one price per date pair.",
        categories: ["flights"],
        notes: [
            "Cached fares for one adult: confirm price and seats with " +
            "jinko#flight_search before quoting them.",
        ],
    },
    request: { method: "POST", path: "/flight_calendar" },
    input: { schema: { body: zBody } },
});
