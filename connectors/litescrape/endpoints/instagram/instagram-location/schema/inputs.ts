import { z } from "zod";

/** GET /instagram/location query (https://litescrape.com/docs/instagram-location, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramLocationQuery = z.object({
    location_id: z.string().regex(/^[1-9][0-9]{0,19}$/).describe(
        "Numeric location ID from an Instagram location URL.",
    ),
}).strict();
