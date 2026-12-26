import { z } from "zod";

/** Strale `pdf-extract` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    base64: z.string().describe("Base64-encoded PDF").optional(),
    extract: z.string().describe("What data to extract (natural language)")
        .optional(),
    url: z.string().describe("URL to a PDF file").optional(),
});
