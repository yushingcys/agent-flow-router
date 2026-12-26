import { z } from "zod";
import { zTripId } from "../../../schema/common.ts";

/** POST /v1/get_booking */
export const zBody = z.strictObject({
    trip_id: zTripId,
    check_eligibility: z.boolean().describe(
        "false skips the slower live check with the airline or supplier.",
    ).optional(),
});
