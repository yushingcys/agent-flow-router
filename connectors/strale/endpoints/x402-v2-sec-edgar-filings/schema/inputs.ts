import { z } from "zod";

/** Strale `sec-edgar-filings` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    cik: z.string().describe(
        "SEC Central Index Key, e.g. 320193 (one of ticker, cik or company_name is required)",
    ).optional(),
    company_name: z.string().describe(
        "Company name as SEC lists it, e.g. Apple Inc. Matched exactly, then ignoring case, punctuation and legal suffixes such as Inc or Corp. Several matches return the candidates to retry with cik. Used only when ticker and cik are absent.",
    ).optional(),
    form_type: z.string().describe(
        "Only return this form type, e.g. 10-K, 10-Q, 8-K, 4, S-1",
    ).optional(),
    limit: z.number().int().describe("Filings to return, 1-50. Default: 20")
        .optional(),
    since_date: z.string().describe(
        "Only return filings filed on or after this date (YYYY-MM-DD)",
    ).optional(),
    ticker: z.string().describe(
        "Exchange ticker symbol, e.g. AAPL (one of ticker, cik or company_name is required)",
    ).optional(),
});
