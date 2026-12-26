import { z } from "zod";

/** Strale `austrian-company-data` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().describe(
        "Company name for a registry search. Must resolve to exactly one Firmenbuch entry; ambiguous names return a candidate list and require a follow-up call with registration_number.",
    ).optional(),
    registration_number: z.string().describe(
        'Austrian Firmenbuchnummer, up to 6 digits plus a check letter (e.g. "FN 93363 z" or "93363z").',
    ).optional(),
});
