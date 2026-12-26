import { z } from "zod";

/** Strale `html-to-pdf` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    html: z.string().describe("HTML string to convert").optional(),
    landscape: z.boolean().optional(),
    margins: z.record(z.string(), z.unknown()).optional(),
    paper_size: z.string().optional(),
    url: z.string().describe("URL to convert").optional(),
});
