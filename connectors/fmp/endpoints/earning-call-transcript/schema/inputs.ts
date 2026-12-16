import { z } from "zod";

/** `GET /stable/earning-call-transcript` query parameters (FMP Stable API). */
export const zTranscriptQueryParams = z.strictObject({
    symbol: z.string().min(1).describe(
        "Public stock ticker symbol, e.g. 'AAPL', 'NVDA'.",
    ),
    year: z.number().int().min(1990).max(2100).describe(
        "Fiscal year of the earnings call, e.g. 2025.",
    ),
    quarter: z.number().int().min(1).max(4).describe(
        "Fiscal quarter of the earnings call (1, 2, 3, or 4).",
    ),
});
