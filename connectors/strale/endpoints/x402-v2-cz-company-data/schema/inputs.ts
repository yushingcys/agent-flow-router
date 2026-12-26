import { z } from "zod";

/** Strale `cz-company-data` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    ico: z.string().describe(
        "Czech IČO (8 digits) or company name for fuzzy lookup",
    ),
});
