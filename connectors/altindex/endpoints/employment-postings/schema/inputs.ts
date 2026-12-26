import { z } from "zod";
import { zCursor, zDateRange, zTicker } from "../../../schema/common.ts";

/** GET /employment/postings */
export const zQueryParams = z.strictObject({
    ticker: zTicker.describe(
        "Ticker, like AAPL. Needed unless you send cursor.",
    ).optional(),
    ...zDateRange,
    limit: z.number().int().min(1).max(500).describe(
        "Rows per page (default 100, max 500).",
    ).optional(),
    cursor: zCursor,
    role_family: z.string().regex(
        /^(retail|engineering|corporate|operations|unknown)(,(retail|engineering|corporate|operations|unknown))*$/,
    ).describe(
        "Comma-separated families to keep: retail, engineering, corporate, " +
            "operations, unknown.",
    ).optional(),
});
