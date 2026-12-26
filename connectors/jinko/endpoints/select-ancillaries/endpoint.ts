import { defineEndpoint } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/select_ancillaries */
export default defineEndpoint({
    meta: {
        displayName: "Select Flight Extras",
        summary:
            "Add bags, seats, meals or assistance to a flight in your trip " +
            "before checkout.",
        description:
            "Paid extras raise the trip total the traveler pays. Nothing is " +
            "charged until they pay.",
        categories: ["flights"],
    },
    request: { method: "POST", path: "/select_ancillaries" },
    input: { schema: { body: zBody } },
    resources: { uses: [{ id: "jinko/trip", key: "$.body.trip_id" }] },
});
