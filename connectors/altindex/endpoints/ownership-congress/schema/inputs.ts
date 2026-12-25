import { z } from "zod";
import { zCursor, zDateRange, zTicker } from "../../../schema/common.ts";

/** GET /ownership/congress */
export const zQueryParams = z.strictObject({
    ticker: zTicker.describe("Ticker, like AAPL. Omit for the whole market.")
        .optional(),
    politician: z.string().max(120).describe(
        "Full name as the `politician` field gives it, any case.",
    ).optional(),
    side: z.enum(["buy", "sell"]).describe("Only buys or only sells.")
        .optional(),
    ...zDateRange,
    limit: z.number().int().min(1).max(500).describe(
        "Rows per page (default 100, max 500).",
    ).optional(),
    cursor: zCursor,
});
