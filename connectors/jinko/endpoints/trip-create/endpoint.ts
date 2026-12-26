import { defineEndpoint } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/trip without a trip_id - the jinko/trip CREATES anchor. */
export default defineEndpoint({
    meta: {
        displayName: "Create Trip",
        summary:
            "Start a trip from a chosen flight, hotel or rental car, with its " +
            "travelers.",
        description:
            "A trip holds everything booked and paid together. Nothing is " +
            "booked, priced or charged yet. Returns the `trip_id` the other " +
            "trip and booking endpoints take.",
        categories: ["flights", "hotels", "car-rentals"],
        notes: [
            "Every call makes a new trip. Use jinko#trip/update to add to one " +
            "you have.",
            "Names must match the passport, in Latin letters.",
        ],
    },
    request: { method: "POST", path: "/trip" },
    input: { schema: { body: zBody } },
    resources: {
        provisions: [{
            id: "jinko/trip",
            /** A created trip nobody owns could never be read, paid or
             *  cancelled again - the throw is the host's alarm. */
            seed: ({ data, utils }) => {
                const id = utils.json.optionalStr(data.output, "$.trip_id");
                if (id === undefined || id === "") {
                    throw new Error("jinko returned success but no trip_id");
                }
                return {
                    resource: "jinko/trip",
                    externalId: id,
                    identifier: id,
                    data: {},
                };
            },
        }],
    },
});
