import { z } from "zod";
import { zCursor, zDateRange, zTicker } from "../../../schema/common.ts";

/** GET /news/articles */
export const zQueryParams = z.strictObject({
    ticker: zTicker.describe(
        "Ticker, like AAPL. Needed unless you send cursor.",
    ).optional(),
    ...zDateRange,
    limit: z.number().int().min(1).max(500).describe(
        "Rows per page (default 100, max 500).",
    ).optional(),
    cursor: zCursor,
    include_unfeatured: z.boolean().describe(
        "true adds articles that do not name the company in the title " +
            "(default false).",
    ).optional(),
    min_relevance: z.number().min(0).max(1).describe(
        "Lowest relevance to keep, 0 to 1 (default 0.5). 1 means the " +
            "company name is in the title.",
    ).optional(),
});
