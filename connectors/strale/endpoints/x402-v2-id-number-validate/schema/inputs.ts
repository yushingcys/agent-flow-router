import { z } from "zod";

/** Strale `id-number-validate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    country_code: z.string().describe(
        "ISO 2-letter country code (SE, FI, NO, DK, GB, US, DE)",
    ),
    id_number: z.string().describe("National identification number"),
});
