import { z } from "zod";

/** Strale `polish-company-data` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    krs_number: z.string().describe(
        "KRS number (10 digits). Company-name search is not supported.",
    ),
});
