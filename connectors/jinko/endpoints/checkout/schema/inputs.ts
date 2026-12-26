import { z } from "zod";
import { zTravelerType, zTripId } from "../../../schema/common.ts";

/** POST /v1/checkout */
export const zBody = z.strictObject({
    trip_id: zTripId,
    travelers: z.array(z.strictObject({ traveler_type: zTravelerType })).min(1)
        .describe("Traveler types to price, only for a trip without travelers.")
        .optional(),
});
