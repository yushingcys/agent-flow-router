import { z } from "zod";

/** GET /social/leaderboard */
export const zQueryParams = z.strictObject({
    platform: z.enum(["reddit", "wallstreetbets"]).describe(
        "Platform to read.",
    ),
    metric: z.enum(["mentions"]).describe(
        "Ranking metric (default mentions, the only one).",
    ).optional(),
    limit: z.number().int().min(1).max(100).describe(
        "Rows to return (default 25, max 100).",
    ).optional(),
});
