import { z } from "zod";

/** Strale `pr-description-generate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    diff: z.string(),
    title: z.string().optional(),
});
