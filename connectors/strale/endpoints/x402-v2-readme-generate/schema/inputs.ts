import { z } from "zod";

/** Strale `readme-generate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    project_description: z.string(),
    project_name: z.string().optional(),
    tech_stack: z.string().optional(),
});
