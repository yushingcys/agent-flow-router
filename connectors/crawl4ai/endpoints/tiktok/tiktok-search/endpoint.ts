// Mirrors https://api.crawl4ai.com/tools/tiktok-search, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    date_posted: z.string().describe(
        "`date_posted` keeps the last 1, 7, 30, 90 or 180 days (0 = " +
            "all). Default 0.",
    ).optional(),
    limit: z.number().int().min(1).describe(
        "`limit` how many (at most 100). Default 20.",
    ).optional(),
    query: z.string().min(1).describe(
        "`query` is the search words",
    ),
    sort_by: z.string().describe(
        "`sort_by` sorts the up to 100 videos we read, not all of " +
            "TikTok's search: relevance, likes or newest. Default " +
            "relevance.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "TikTok Search",
        summary: "Search TikTok for videos by keyword.",
        description:
            "TikTok videos for a search. `query` is the search words; " +
            "`limit` how many (at most 100). `sort_by` sorts the up to 100 " +
            "videos we read, not all of TikTok's search: relevance, likes " +
            "or newest; `date_posted` keeps the last 1, 7, 30, 90 or 180 " +
            "days (0 = all). Videos come from TikTok's keyword pages (4 to " +
            "8 s), else its suggestions, our tiktok.com search, then its " +
            "typo fix. If none finds a video: no rows, free (marked partial " +
            "when TikTok holds nothing and the words cannot be checked); " +
            "try_again (503, free) when a TikTok read or our search failed, " +
            "was late or had no time left.",
        docsUrl: "https://crawl4ai.com/tools/tiktok-search",
        categories: ["tiktok"],
        notes: [
            "Rows carry: post_id, url, description, hashtags, created_at, " +
            "author, stats, duration_s, cover, music, corrected_query.",
        ],
    },
    endpoint: "/tiktok/search",
    request: { method: "POST", path: "/tools/tiktok-search" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 920 } }),
    },
});
