import { z } from "zod";

/** Strale `hs-code-lookup` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    product: z.string().describe("Product description to classify"),
});
