import { z } from "zod";

/** Strale `json-repair` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    json: z.string().describe("Broken JSON string to repair"),
});
