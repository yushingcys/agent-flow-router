import { z } from "zod";

/** Strale `gitignore-generate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    frameworks: z.array(z.unknown()).optional(),
    ides: z.array(z.unknown()).optional(),
    languages: z.array(z.unknown()).optional(),
});
