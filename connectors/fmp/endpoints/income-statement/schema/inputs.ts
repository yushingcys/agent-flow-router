import { z } from "zod";

/** `GET /stable/income-statement` query parameters (FMP Stable API). */
export const zIncomeStatementQueryParams = z.strictObject({
    symbol: z.string().min(1).describe(
        "Public stock ticker symbol, e.g. 'AAPL', 'MSFT'.",
    ),
    period: z.enum(["annual", "quarter", "FY", "Q1", "Q2", "Q3", "Q4"])
        .optional()
        .describe(
            "Reporting period: 'annual' (or 'FY') or 'quarter' (or 'Q1'-'Q4'). Defaults to annual.",
        ),
    limit: z.number().int().min(1).max(100).optional().describe(
        "Maximum number of historical periods to return (1-100; free tier typically caps at 5 annual periods).",
    ),
});
