import { z } from "zod";

/** Strale `enhanced-due-diligence` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().describe("Company name to investigate"),
    company_number: z.string().describe(
        "Company registration number (optional)",
    ).optional(),
    country_code: z.string().describe("ISO 2-letter country code"),
});
