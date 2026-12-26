import { z } from "zod";

/** Strale `uk-companies-house-officers` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().optional(),
    company_number: z.string().optional(),
});
