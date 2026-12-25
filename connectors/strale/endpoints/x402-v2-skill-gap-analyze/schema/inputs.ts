import { z } from "zod";

/** Strale `skill-gap-analyze` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    candidate_skills: z.array(z.unknown()),
    required_skills: z.array(z.unknown()),
});
