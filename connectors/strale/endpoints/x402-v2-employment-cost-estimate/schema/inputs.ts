import { z } from "zod";

/** Strale `employment-cost-estimate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    country_code: z.string(),
    currency: z.string().optional(),
    gross_salary: z.number(),
});
