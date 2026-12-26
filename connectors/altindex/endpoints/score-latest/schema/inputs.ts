import { z } from "zod";

/** GET /score/latest */
export const zQueryParams = z.strictObject({
    tickers: z.string().min(1).max(2000).describe(
        "Comma-separated tickers, like AAPL,MSFT,NVDA. The account plan " +
            "caps how many.",
    ),
});
