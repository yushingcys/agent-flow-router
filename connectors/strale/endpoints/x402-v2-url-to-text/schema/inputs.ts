import { z } from "zod";

/** Strale `url-to-text` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    url: z.string().describe(
        "URL of the web page, text document or PDF to extract text from",
    ),
});
