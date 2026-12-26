import { z } from "zod";

/** Strale `invoice-process` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    target_currency: z.string().describe(
        "Convert amounts to this currency (optional)",
    ).optional(),
    url: z.string().describe("URL of the invoice image or PDF to extract"),
});
