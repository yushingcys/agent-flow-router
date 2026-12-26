import { z } from "zod";
import { zTripId } from "../../../schema/common.ts";

/** POST /v1/select_ancillaries */
export const zBody = z.strictObject({
    trip_id: zTripId,
    item_id: z.string().min(1).describe("The flight's `item_id` in the trip."),
    selections: z.array(z.strictObject({
        offer_id: z.string().min(1).describe(
            "Extra to take, from jinko#trip/{trip_id}/ancillaries.",
        ),
        traveler_ref: z.string().min(1).describe("Whom it is for, like pax_1.")
            .optional(),
        segment_ref_ids: z.array(z.string().min(1)).min(1).describe(
            "Flight segment, for a seat.",
        ).optional(),
        seat_number: z.string().min(1).describe(
            "Seat to take, for a seat offer.",
        ).optional(),
        journey_ref_id: z.string().min(1).optional(),
        quantity: z.number().int().min(1).optional(),
    })).min(1).describe(
        "The complete selection: it replaces the earlier one, so include " +
            "every extra to keep.",
    ),
});
