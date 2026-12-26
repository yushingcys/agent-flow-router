import { z } from "zod";

/** GET /v1/hotel_reviews/{hotel_id} */
export const zPathParams = z.strictObject({
    hotel_id: z.string().min(1).describe(
        "`hotel_id` from jinko#hotel_search, unchanged.",
    ),
});

export const zQueryParams = z.strictObject({
    limit: z.number().int().min(1).max(50).describe(
        "Reviews per page (default 10, max 50).",
    ).optional(),
    offset: z.number().int().min(0).describe("Reviews to skip (default 0).")
        .optional(),
});
