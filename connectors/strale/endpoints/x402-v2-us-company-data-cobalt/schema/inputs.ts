import { z } from "zod";

/** Strale `us-company-data-cobalt` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_id: z.string().describe(
        "SoS-issued business ID (registration number). Canonical input when known.",
    ).optional(),
    company_name: z.string().describe(
        "Optional fallback input - company name to search if no ID is known.",
    ).optional(),
    state: z.string().describe(
        'Required 2-letter US state code (e.g. "DE", "CA", "NY"). Cobalt routes per state.',
    ),
});
