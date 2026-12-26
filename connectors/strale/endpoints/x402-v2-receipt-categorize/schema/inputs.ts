import { z } from "zod";

/** Strale `receipt-categorize` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    base64: z.string().optional(),
    image_url: z.string().optional(),
    text: z.string().optional(),
});
