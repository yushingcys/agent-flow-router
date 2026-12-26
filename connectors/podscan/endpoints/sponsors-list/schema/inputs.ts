import { z } from "zod";

/** GET /sponsors */
export const zQueryParams = z.strictObject({
    sort: z.enum(["reach", "podcast_count", "rising"]).describe(
        "reach weighs audience and show count, podcast_count counts shows, " +
            "rising lists recently found sponsors.",
    ).optional(),
    limit: z.number().int().min(1).max(100).describe(
        "Sponsors to return, up to 100.",
    ).optional(),
});
