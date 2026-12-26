import { z } from "zod";
import { zDate, zLocation, zTripId } from "../../../schema/common.ts";

/** POST /v1/exchange_shop */
export const zBody = z.strictObject({
    trip_id: zTripId,
    booked_item_id: z.string().regex(/^itm_[a-z2-7]+$/).describe(
        "The booked item, from jinko#get_booking. Needed when the booking " +
            "holds more than one of that kind.",
    ).optional(),
    segments_to_exchange: z.array(z.strictObject({
        origin_location: zLocation,
        destination_location: zLocation,
        departure_date: zDate.describe("New date for this leg."),
    })).min(1).describe(
        "The booked legs to change, by their own first and last airport.",
    ),
});
