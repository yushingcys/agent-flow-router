import { z } from "zod";

/** `GET /v2/brands/ticker/{ticker}` path parameters (docs.brandfetch.com). */
export const zBrandTickerPathParams = z.strictObject({
    ticker: z.string().min(1).describe(
        "Public stock ticker symbol, e.g. 'AAPL', 'MSFT', 'NVDA'.",
    ),
});
