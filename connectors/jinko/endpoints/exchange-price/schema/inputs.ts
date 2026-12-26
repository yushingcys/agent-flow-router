import { z } from "zod";
import { zTripId } from "../../../schema/common.ts";

/** POST /v1/exchange_price */
export const zBody = z.strictObject({
    trip_id: zTripId,
    booked_item_id: z.string().regex(/^itm_[a-z2-7]+$/).describe(
        "The booked item, from jinko#get_booking. Needed when the booking " +
            "holds more than one of that kind.",
    ).optional(),
    offer_id: z.string().min(1).describe("Offer from jinko#exchange_shop."),
});
