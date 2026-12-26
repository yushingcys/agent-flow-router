import { z } from "zod";

/** GET /datatables/{publisher}/{table} query. `filters` becomes one query
 *  parameter per column, the other knobs become `qopts.*`. The key pattern
 *  keeps `qopts.export` (a bulk zip job) and the key parameter out. */
export const zQueryParams = z.strictObject({
    filters: z.record(
        z.string().regex(
            /^(?!api_key$)[A-Za-z_][A-Za-z0-9_]*(\.(gt|lt|gte|lte))?$/,
        ),
        z.union([z.string().min(1), z.number()]),
    ).describe(
        'Column filters, like {"ticker": "SPY", "date.gte": "2026-01-01"}. ' +
            "Add .gt, .lt, .gte or .lte to a column to compare. Only the " +
            "table's filterable columns work.",
    ).optional(),
    columns: z.string().min(1).describe(
        "Comma-separated columns to return (default all).",
    ).optional(),
    per_page: z.number().int().min(1).max(10_000).describe(
        "Rows per page, up to 10,000.",
    ).optional(),
    cursor_id: z.string().min(1).describe(
        "`meta.next_cursor_id` from the previous page, with the same query.",
    ).optional(),
});
