import { z } from "zod";

/** Strale `sepa-readiness` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    iban: z.string(),
    source_currency: z.string().describe("ISO 4217 currency code, omit if EUR")
        .optional(),
    vat_number: z.string(),
});
