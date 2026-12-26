import { z } from "zod";

/** Strale `slovenian-company-data` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().describe(
        "Slovenian company name (fuzzy keyword match; first hit returned)",
    ).optional(),
    reg_number: z.string().describe(
        "Slovenian matična številka (7-digit base or 10-digit including 3-digit branch suffix; main entity is suffix 000)",
    ),
    task: z.string().describe(
        "Free-text input - first matching matična številka or company name is used",
    ).optional(),
});
