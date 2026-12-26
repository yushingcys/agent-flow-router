// Mirrors https://api.crawl4ai.com/tools/youtube-search, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { cursorAlone } from "../../../schema/paging.ts";

export const zBody = z.object({
    cursor: z.string().describe(
        "The next_cursor of the page before; send it alone to get the " +
            "next page. It lasts 6 hours; after that, or past page 8 when " +
            "the box no longer holds the page's place (also with " +
            "bypass_cache), the call answers 400 cursor_expired: start " +
            "again without it.",
    ).optional(),
    limit: z.number().int().min(1).describe(
        "The most videos in one answer, 1 to 20, in YouTube's order; " +
            "the answer's next_cursor gets the next ones. A later page can " +
            "repeat a few videos (about 1 in 10), because YouTube repeats " +
            "them. Default 20.",
    ).optional(),
    query: z.string().min(1).describe(
        "Words to find videos by.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "YouTube Search",
        summary: "Search YouTube for videos.",
        description:
            "The videos YouTube finds for a query: title, link, video id, " +
            'channel, views, when it was published (as YouTube says it, "3 ' +
            'years ago"), length and a short description. `limit` caps the ' +
            "rows in one answer (at most 20); the answer's next_cursor gets " +
            "the next ones. A run takes about a second: YouTube's own " +
            "search answer, plus one more call per page when it holds fewer " +
            "videos than `limit`.",
        docsUrl: "https://crawl4ai.com/tools/youtube-search",
        categories: ["youtube"],
        notes: [
            "Rows carry: title, url, video_id, channel, views, published, " +
            "length, description.",
            "Give `query`, or `cursor` alone for the next page (the " +
            "answer's `next_cursor`).",
        ],
    },
    endpoint: "/youtube/search",
    request: { method: "POST", path: "/tools/youtube-search" },
    input: { schema: { body: zBody }, toRequest: cursorAlone },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1000 } }),
    },
});
