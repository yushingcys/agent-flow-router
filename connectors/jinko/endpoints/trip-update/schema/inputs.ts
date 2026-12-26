import { z } from "zod";
import { zTravelerFields, zTripId } from "../../../schema/common.ts";

/** POST /v1/trip */
export const zBody = z.strictObject({
    trip_id: zTripId,
    add_item: z.strictObject({
        trip_item_token: z.string().min(1).describe(
            "Token of the chosen fare, room rate, car or booked-flight extra.",
        ),
        special_requests: z.array(z.string().min(1).max(500)).min(1).max(10)
            .describe("Hotel only: wishes passed to the hotel, not guaranteed.")
            .optional(),
        traveler_ref: z.string().min(1).describe(
            "Only for extras from jinko#get_booking_ancillaries: whom it is for.",
        ).optional(),
        seat_number: z.string().min(1).describe(
            "Only for paid seats from jinko#get_booking_ancillaries.",
        ).optional(),
    }).describe("One item to add.").optional(),
    ...zTravelerFields,
    remove_item: z.strictObject({ item_id: z.string().min(1) }).describe(
        "One item to remove, by its `item_id`.",
    ).optional(),
});
