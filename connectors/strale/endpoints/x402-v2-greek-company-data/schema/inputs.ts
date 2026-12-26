import { z } from "zod";

/** Strale `greek-company-data` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    afm: z.string().describe(
        "Greek tax ID (AFM, 9 digits) - used as fallback when GEMI number is not known",
    ).optional(),
    gemi_number: z.string().describe("Greek GEMI registry number (6-14 digits)")
        .optional(),
});
