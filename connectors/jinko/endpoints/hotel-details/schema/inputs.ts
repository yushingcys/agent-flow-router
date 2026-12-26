import { z } from "zod";

/** GET /v1/hotel_details/{hotel_id} */
export const zPathParams = z.strictObject({
    hotel_id: z.string().min(1).describe(
        "`hotel_id` from jinko#hotel_search, unchanged.",
    ),
});
