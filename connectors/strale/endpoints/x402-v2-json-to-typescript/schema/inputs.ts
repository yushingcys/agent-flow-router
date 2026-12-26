import { z } from "zod";

/** Strale `json-to-typescript` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    export: z.boolean().optional(),
    json: z.unknown().describe("JSON string or object"),
    root_name: z.string().optional(),
});
