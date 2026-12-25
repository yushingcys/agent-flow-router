import { z } from "zod";

/** Strale `insolvency-check` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().describe("Company name"),
    company_number: z.string().describe(
        "Company registration number if known (optional)",
    ).optional(),
    country_code: z.string().describe("Country code (ISO 2-letter)"),
});
