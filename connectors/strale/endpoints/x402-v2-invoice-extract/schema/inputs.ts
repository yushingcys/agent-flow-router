import { z } from "zod";

/** Strale `invoice-extract` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    base64: z.string().describe("Base64-encoded invoice file").optional(),
    task: z.string().max(500).describe(
        "Optional short hint for the reader, for example that the invoice is in Swedish",
    ).optional(),
    url: z.string().describe("URL to invoice image or PDF").optional(),
});
