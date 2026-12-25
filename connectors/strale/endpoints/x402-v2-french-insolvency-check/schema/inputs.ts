import { z } from "zod";

/** Strale `french-insolvency-check` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().describe(
        "French company name to search for (alternative to SIREN)",
    ).optional(),
    siren: z.string().describe("9-digit French company identifier (SIREN)")
        .optional(),
    task: z.string().describe("Free-text alias - SIREN or company name")
        .optional(),
});
