import { z } from "zod";
import { zEventType } from "../../../schema/common.ts";

/** GET /research/latest */
export const zQueryParams = z.strictObject({
    tickers: z.string().min(1).max(2000).describe(
        "Comma-separated tickers, like AAPL,MSFT,NVDA. The account plan " +
            "caps how many.",
    ),
    type: zEventType.describe("Only this event type.").optional(),
    limit: z.number().int().min(1).max(50).describe(
        "Events per ticker (default 5, max 50).",
    ).optional(),
});
