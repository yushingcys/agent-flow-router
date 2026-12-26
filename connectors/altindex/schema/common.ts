import { z } from "zod";

/** Fragments shared by several AltIndex endpoints -
 *  v2.api.altindex.com/api/openapi.json (2.0.0, read 2026-12-25). */
export const zTicker = z.string().min(1).max(20);

const zDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

/** History older than the account plan allows answers 403
 *  HISTORY_LIMIT_EXCEEDED. */
export const zDateRange = {
    from: zDate.describe("Start date, YYYY-MM-DD.").optional(),
    to: zDate.describe("End date, YYYY-MM-DD.").optional(),
};

/** One daily or monthly series, or a batch of them for one request. */
export const zSeriesParams = {
    ticker: zTicker.describe("One ticker, like AAPL. Send this or tickers.")
        .optional(),
    tickers: z.string().min(1).max(2000).describe(
        "Comma-separated tickers for a batch, still one request. The " +
            "account plan caps how many.",
    ).optional(),
    ...zDateRange,
};

export const zCursor = z.string().min(1).max(2000).describe(
    "`next_cursor` from the previous page. It carries the whole query: " +
        "start a new query to change a filter.",
).optional();

export const zEventType = z.enum([
    "ai_score",
    "reddit_mentions",
    "reddit_realtime",
    "sentiment",
    "djt_realtime",
    "instagram_followers",
    "facebook_ptat",
    "youtube_subscribers",
    "tiktok_followers",
    "twitter_followers",
    "job_posts",
    "event",
    "acquisition",
    "expansion_downsize",
    "layoffs",
    "leadership_changes",
    "legal_issue",
]);
