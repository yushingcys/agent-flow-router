import { z } from "zod";

/** Strale `no-bankruptcy-check` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().describe(
        "Optional fallback input - Norwegian company name to search Brønnøysundregistrene if no org number is known.",
    ).optional(),
    org_number: z.string().describe(
        "9-digit Norwegian organization number (with or without spaces). Canonical input.",
    ).optional(),
});
