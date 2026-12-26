import { z } from "zod";
import { zTripId } from "../../../schema/common.ts";

/** POST /v1/car_cancel_commit */
export const zBody = z.strictObject({
    trip_id: zTripId,
    booked_item_id: z.string().regex(/^itm_[a-z2-7]+$/).describe(
        "The booked item, from jinko#get_booking. Needed when the booking " +
            "holds more than one of that kind.",
    ).optional(),
    quote_id: z.string().min(1).describe(
        "`quote_id` from the preview the traveler agreed to.",
    ),
    reason: z.string().describe("Why it is cancelled.").optional(),
    manual_ok: z.boolean().describe(
        "true hands a case that cannot be done online to a Jinko agent.",
    ).optional(),
});
