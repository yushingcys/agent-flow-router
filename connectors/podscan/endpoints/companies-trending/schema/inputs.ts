import { z } from "zod";

/** GET /companies/trending */
export const zQueryParams = z.strictObject({
    window: z.enum(["daily", "weekly", "monthly"]).describe(
        "Trend window (default weekly).",
    ).optional(),
    limit: z.number().int().min(1).max(100).describe(
        "Companies to return (default 20, max 100).",
    ).optional(),
});
