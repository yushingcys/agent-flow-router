import { z } from "zod";

/** Strale `customer-risk-screen` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    birth_date: z.string().describe(
        "Date of birth for person screening (optional)",
    ).optional(),
    country_code: z.string().describe("Country code (optional)").optional(),
    name: z.string().describe("Person or company name to screen"),
});
