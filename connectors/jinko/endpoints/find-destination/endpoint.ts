import { defineEndpoint } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/find_destination */
export default defineEndpoint({
    meta: {
        displayName: "Discover Destinations by Fare",
        summary:
            "Rank the places you can fly to from an origin by their lowest " +
            "cached fare.",
        description:
            'Answers "where can I go for under 250 euros" from cached fares, ' +
            "across dates, trip length, cabin and budget.",
        categories: ["flights"],
        notes: [
            "Cached fares for one adult: confirm price and seats with " +
            "jinko#flight_search before quoting them.",
        ],
    },
    request: { method: "POST", path: "/find_destination" },
    input: { schema: { body: zBody } },
});
