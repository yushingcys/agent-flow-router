import { z } from "zod";

/** Strale `pii-redact` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    text: z.string().describe("Text to redact PII from"),
});
