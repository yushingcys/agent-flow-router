// Mirrors https://api.crawl4ai.com/tools/hackernews-search, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { cursorAlone } from "../../../schema/paging.ts";

export const zBody = z.object({
    cursor: z.string().describe(
        "The next_cursor of the page before; send it alone to get the " +
            "next page",
    ).optional(),
    limit: z.number().int().min(1).describe(
        "The most hits in one answer, 1 to 100, in Hacker News search's " +
            "order; the answer's next_cursor gets the next ones (by " +
            "relevance, at most 1,000 hits a query; by date it goes on). " +
            "Default 20.",
    ).optional(),
    query: z.string().min(1).describe(
        "Words to find stories or comments by.",
    ).optional(),
    sort: z.string().describe(
        "`sort` is relevance or date. Default relevance.",
    ).optional(),
    tags: z.string().describe(
        "`tags` picks story, comment, ask_hn, show_hn or poll. Default story.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Hacker News Search",
        summary: "Search Hacker News stories and comments.",
        description:
            "Stories or comments on Hacker News that match a query, from " +
            "the public Algolia API: title, link, points, author, comment " +
            "count, time, and the Hacker News page. `tags` picks story, " +
            "comment, ask_hn, show_hn or poll; `sort` is relevance or date; " +
            "`limit` up to 100 in one call.",
        docsUrl: "https://crawl4ai.com/tools/hackernews-search",
        categories: ["hackernews"],
        notes: [
            "Rows carry: title, url, hn_url, points, author, comments, " +
            "created, id, text.",
            "Give `query`, or `cursor` alone for the next page (the " +
            "answer's `next_cursor`).",
        ],
    },
    endpoint: "/hackernews/search",
    request: { method: "POST", path: "/tools/hackernews-search" },
    input: { schema: { body: zBody }, toRequest: cursorAlone },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1650 } }),
    },
});
