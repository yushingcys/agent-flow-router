import { defineEndpoint } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/find_dates */
export default defineEndpoint({
    meta: {
        displayName: "Compare Fares by Date",
        summary:
            "Get the cheapest cached fare for each departure and return date " +
            "pair.",
        description:
            "A varied shortlist of date options spread over your travel window, " +
            "one cheapest itinerary per pair.",
        categories: ["flights"],
        notes: [
            "Cached fares for one adult: confirm price and seats with " +
            "jinko#flight_search before quoting them.",
        ],
    },
    request: { method: "POST", path: "/find_dates" },
    input: { schema: { body: zBody } },
});
