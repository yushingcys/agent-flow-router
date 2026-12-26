import { z } from "zod";

/** Strale `kyb-essentials-us` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().describe("US company name or EIN"),
});
