import { z } from "zod";

/** Strale `finnish-company-data` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    business_id: z.string().describe("Finnish Business ID (e.g. 0112038-9)")
        .optional(),
    company_name: z.string().describe(
        "Finnish company name (resolved via scored PRH search)",
    ).optional(),
    name: z.string().describe("Alias for company_name").optional(),
    org_number: z.string().describe("Alias for business_id").optional(),
    query: z.string().describe("Free-text alias - business ID or company name")
        .optional(),
    task: z.string().describe("Free-text alias - business ID or company name")
        .optional(),
});
