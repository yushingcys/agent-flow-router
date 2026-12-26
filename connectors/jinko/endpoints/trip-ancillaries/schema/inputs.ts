import { z } from "zod";
import { zTripId } from "../../../schema/common.ts";

/** GET /v1/trip/{trip_id}/ancillaries */
export const zPathParams = z.strictObject({
    trip_id: zTripId,
});
