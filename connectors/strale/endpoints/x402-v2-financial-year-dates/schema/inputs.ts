import { z } from "zod";

/** Strale `financial-year-dates` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    country_code: z.string().describe("ISO 2-letter country code"),
});
