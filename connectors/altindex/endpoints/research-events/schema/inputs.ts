import { z } from "zod";
import {
    zCursor,
    zDateRange,
    zEventType,
    zTicker,
} from "../../../schema/common.ts";

/** GET /research/events */
export const zQueryParams = z.strictObject({
    ticker: zTicker.describe("Ticker, like AAPL. Omit for the whole market.")
        .optional(),
    type: zEventType.describe("Only this event type.").optional(),
    ...zDateRange,
    limit: z.number().int().min(1).max(500).describe(
        "Rows per page (default 100, max 500).",
    ).optional(),
    cursor: zCursor,
});
