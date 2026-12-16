import { z } from "zod";

/** `GET /v2/reports/ratings` query parameters (docs.appfigures.com/api/reference/v2/ratings). */
export const zRatingsReportQueryParams = z.strictObject({
    products: z.string().min(1).optional().describe(
        "Comma-separated Appfigures product IDs to filter by, e.g. '40749212101'.",
    ),
    start_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe(
        "Start date in YYYY-MM-DD format.",
    ),
    end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe(
        "End date in YYYY-MM-DD format.",
    ),
    countries: z.string().min(1).optional().describe(
        "Comma-separated ISO 3166-1 alpha-2 country codes, e.g. 'US,GB,DE'.",
    ),
    group_by: z.enum(["product", "country", "date", "store"]).optional()
        .describe(
            "Pivot dimension for the report: 'product', 'country', 'date', or 'store'.",
        ),
    granularity: z.enum(["daily", "weekly", "monthly", "yearly"]).optional()
        .describe(
            "Time granularity when grouping by date: 'daily', 'weekly', 'monthly', or 'yearly'.",
        ),
});
