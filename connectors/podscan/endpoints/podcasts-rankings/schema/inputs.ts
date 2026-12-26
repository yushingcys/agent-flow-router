import { z } from "zod";

/** GET /podcasts/rankings */
export const zQueryParams = z.strictObject({
    min_score: z.number().int().min(0).max(100).describe(
        "Lowest score (default 0).",
    ).optional(),
    max_score: z.number().int().min(0).max(100).describe(
        "Highest score (default 100).",
    ).optional(),
    order: z.enum(["asc", "desc"]).describe(
        "desc puts the highest scores first (default).",
    ).optional(),
    limit: z.number().int().min(1).max(1000).describe(
        "Podcasts to return (default 250, max 1000).",
    ).optional(),
});
