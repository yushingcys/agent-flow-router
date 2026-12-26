import { z } from "zod";

/** Strale `ted-procurement` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    country: z.string().describe("ISO country code filter (e.g. SE, DE)")
        .optional(),
    cpv_code: z.string().describe("CPV code filter").optional(),
    keyword: z.string().describe("Search keyword for tenders"),
});
