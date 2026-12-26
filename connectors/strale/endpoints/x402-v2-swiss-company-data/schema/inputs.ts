import { z } from "zod";

/** Strale `swiss-company-data` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().describe(
        'Company name. Zefix matches diacritics literally, so use the exact registered spelling (e.g. "Nestlé"). Accepted only on a confident name match.',
    ).optional(),
    uid: z.string().describe("Swiss UID (CHE-xxx.xxx.xxx) or EHRAID")
        .optional(),
});
