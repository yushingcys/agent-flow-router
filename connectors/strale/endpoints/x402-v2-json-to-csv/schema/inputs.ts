import { z } from "zod";

/** Strale `json-to-csv` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    data: z.array(z.unknown()).describe("Array of objects to convert"),
    delimiter: z.string().describe("Column delimiter (default: comma)")
        .optional(),
});
