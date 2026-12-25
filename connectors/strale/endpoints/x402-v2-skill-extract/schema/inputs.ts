import { z } from "zod";

/** Strale `skill-extract` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    text: z.string().describe("Job description or CV text"),
});
