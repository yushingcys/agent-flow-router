import { z } from "zod";

/** Strale `estonian-company-data` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().describe(
        "Company name. Resolved against the Business Register and accepted only on a confident name match - an ambiguous name is refused rather than resolved to the wrong legal entity.",
    ).optional(),
    name: z.string().describe("Alias for company_name").optional(),
    query: z.string().describe(
        "Free-text alias - registry code or company name",
    ).optional(),
    registry_code: z.string().describe(
        "Estonian registry code, 8 digits (e.g. 10238429)",
    ).optional(),
    task: z.string().describe("Free-text alias - registry code or company name")
        .optional(),
});
