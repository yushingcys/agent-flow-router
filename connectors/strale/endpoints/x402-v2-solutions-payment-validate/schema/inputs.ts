import { z } from "zod";

/** Strale `payment-validate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    iban: z.string(),
    vat_number: z.string(),
});
