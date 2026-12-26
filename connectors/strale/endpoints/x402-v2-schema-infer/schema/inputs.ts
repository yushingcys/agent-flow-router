import { z } from "zod";

/** Strale `schema-infer` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    data: z.unknown().describe("JSON array or CSV string"),
});
