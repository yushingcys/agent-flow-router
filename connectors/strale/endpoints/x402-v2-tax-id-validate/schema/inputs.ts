import { z } from "zod";

/** Strale `tax-id-validate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    country_code: z.string().describe(
        "ISO 2-letter country code (auto-detected from prefix if omitted)",
    ).optional(),
    tax_id: z.string().describe(
        "Tax identification number (with or without country prefix)",
    ),
});
