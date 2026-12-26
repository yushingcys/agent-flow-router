import { z } from "zod";

/** Strale `vat-format-validate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    vat_number: z.string().describe(
        "VAT number including country prefix (e.g. SE556703748501)",
    ),
});
