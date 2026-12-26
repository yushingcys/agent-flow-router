import { z } from "zod";

/** Strale `jsdoc-generate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    code: z.string(),
});
