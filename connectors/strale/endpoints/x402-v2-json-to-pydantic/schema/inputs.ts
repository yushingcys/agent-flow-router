import { z } from "zod";

/** Strale `json-to-pydantic` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    json: z.unknown().describe("JSON string or object"),
    root_name: z.string().optional(),
});
