import { z } from "zod";

/** Strale `gdpr-audit` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    country_code: z.string().describe("ISO 3166-1 alpha-2 (for DPA lookup)")
        .optional(),
    url: z.string(),
});
