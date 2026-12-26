import { z } from "zod";

/** Strale `cz-unreliable-vat-payer` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    dic: z.string().describe(
        "Czech DIČ (CZ + 8-10 digits) or bare IČO (8 digits)",
    ),
});
