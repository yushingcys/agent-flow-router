import { z } from "zod";

const zDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

/** GET /datasets/{database_code}/{dataset_code}/data query. */
export const zQueryParams = z.strictObject({
    limit: z.number().int().min(1).describe(
        "First n rows. 1 returns the latest. Omit for the whole series.",
    ).optional(),
    column_index: z.number().int().min(0).describe(
        "One column. 0 is the date, which is always returned.",
    ).optional(),
    start_date: zDate.describe("From this date, YYYY-MM-DD.").optional(),
    end_date: zDate.describe("Up to this date, YYYY-MM-DD.").optional(),
    order: z.enum(["asc", "desc"]).describe("Date order (default desc).")
        .optional(),
    collapse: z.enum([
        "none",
        "daily",
        "weekly",
        "monthly",
        "quarterly",
        "annual",
    ]).describe("Lower the frequency. Keeps the last row of each period.")
        .optional(),
    transform: z.enum([
        "none",
        "diff",
        "rdiff",
        "rdiff_from",
        "cumul",
        "normalize",
    ]).describe(
        "diff is row change, rdiff its fraction, rdiff_from the change to " +
            "the latest, cumul a running sum, normalize starts at 100.",
    ).optional(),
});
