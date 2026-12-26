import { z } from "zod";

/** GET /topics/trending */
export const zQueryParams = z.strictObject({
    timeframe: z.enum(["daily", "weekly", "monthly"]).describe(
        "Trend window (default daily).",
    ).optional(),
    limit: z.number().int().min(1).max(100).describe(
        "Topics to return (default 10, max 100).",
    ).optional(),
    with_history: z.boolean().describe(
        "Add daily counts for the last 30 days (default false).",
    ).optional(),
    emerging: z.boolean().describe(
        "Only low-volume, fast-growing topics (default false).",
    ).optional(),
});
