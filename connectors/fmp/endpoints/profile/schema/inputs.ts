import { z } from "zod";

/** `GET /stable/profile` query parameters (financialmodelingprep.com/developer/docs/stable). */
export const zProfileQueryParams = z.strictObject({
    symbol: z.string().min(1).describe(
        "Public stock ticker symbol, e.g. 'AAPL', 'MSFT', 'NVDA'.",
    ),
});
