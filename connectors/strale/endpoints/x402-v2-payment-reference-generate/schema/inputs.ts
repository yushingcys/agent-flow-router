import { z } from "zod";

/** Strale `payment-reference-generate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    base_number: z.string().optional(),
    type: z.string().describe("ocr_se/ocr_no/ocr_fi/iso11649/rf"),
});
