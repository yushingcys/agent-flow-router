import { defineEndpoint } from "@shared/core";
import { zPathParams } from "./schema/inputs.ts";

/** GET /v1/trip/{trip_id} */
export default defineEndpoint({
    meta: {
        displayName: "Get Trip Status",
        summary:
            "Read one of your trips: items, travelers, quote, payment and " +
            "booking.",
        description: "`booking_state` follows the booking after payment and " +
            "`booking_ref` appears once it is scheduled. Never read a missing " +
            "price as zero.",
        categories: ["flights", "hotels", "car-rentals"],
        notes: [
            "A `booking_ref` alone does not mean booked: wait for " +
            "`booking_state` completed.",
        ],
    },
    request: { method: "GET", path: "/trip/{trip_id}" },
    input: { schema: { pathParams: zPathParams } },
    resources: { reads: [{ id: "jinko/trip", key: "$.pathParams.trip_id" }] },
});
