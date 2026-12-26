import { z } from "zod";

/** Strale `irish-company-data` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().describe("Irish company name (fuzzy match)")
        .optional(),
    cro_number: z.string().describe("CRO number (5-6 digits)").optional(),
    task: z.string().describe(
        "Free-text input - first matching CRO number or company name is used",
    ).optional(),
});
