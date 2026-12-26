import { z } from "zod";

/** Strale `latvian-company-data` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().describe("Latvian company name (fuzzy match)")
        .optional(),
    reg_number: z.string().describe("Latvian registration number (11 digits)")
        .optional(),
    task: z.string().describe(
        "Free-text input - first matching registration number or company name is used",
    ).optional(),
});
