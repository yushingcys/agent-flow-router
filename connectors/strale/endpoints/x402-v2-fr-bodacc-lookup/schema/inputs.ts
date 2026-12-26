import { z } from "zod";

/** Strale `fr-bodacc-lookup` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().describe(
        "Optional fallback input - company name to search BODACC if no SIREN is known. Resolves to SIREN internally.",
    ).optional(),
    limit: z.number().int().describe(
        "Optional max number of announcements to return (default 50, max 200).",
    ).optional(),
    since_date: z.string().describe(
        "Optional ISO date (YYYY-MM-DD) to filter announcements published on or after this date.",
    ).optional(),
    siren: z.string().describe(
        "9-digit French SIREN (with or without spaces). Canonical input.",
    ).optional(),
});
