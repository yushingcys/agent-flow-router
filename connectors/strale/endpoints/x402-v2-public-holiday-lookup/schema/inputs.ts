import { z } from "zod";

/** Strale `public-holiday-lookup` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    country_code: z.string(),
    year: z.number().optional(),
});
