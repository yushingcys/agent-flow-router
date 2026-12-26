import { z } from "zod";

/** Strale `norwegian-company-data` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().describe(
        'Company name (e.g. "Telenor"). Resolved against Brønnøysundregistrene and accepted only on a confident name match - an ambiguous name is refused rather than resolved to the wrong legal entity.',
    ).optional(),
    company_number: z.string().describe("Alias for org_number").optional(),
    name: z.string().describe("Alias for company_name").optional(),
    org_number: z.string().describe(
        "Norwegian org number, 9 digits (e.g. 923609016)",
    ).optional(),
    query: z.string().describe("Free-text alias - org number or company name")
        .optional(),
    task: z.string().describe("Free-text alias - org number or company name")
        .optional(),
});
