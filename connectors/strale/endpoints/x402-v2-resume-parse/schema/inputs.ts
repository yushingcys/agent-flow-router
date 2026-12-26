import { z } from "zod";

/** Strale `resume-parse` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    base64: z.string().optional(),
    pdf_url: z.string().optional(),
    text: z.string().optional(),
});
