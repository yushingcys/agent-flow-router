import { z } from "zod";

/** Strale `food-safety-rating-uk` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    location: z.string().optional(),
    max_results: z.number().int().optional(),
    name: z.string(),
});
