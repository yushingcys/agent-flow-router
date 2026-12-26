import { z } from "zod";

/** Strale `flatten-json` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    array_handling: z.string().describe("'index' or 'stringify'").optional(),
    data: z.unknown().describe("Nested JSON object"),
    delimiter: z.string().describe("Default '.'").optional(),
});
