// Mirrors https://api.crawl4ai.com/tools/hackernews-item, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { cursorAlone } from "../../../schema/paging.ts";

export const zBody = z.object({
    cursor: z.string().describe(
        "The next_cursor of the page before; send it alone to get the " +
            "next page",
    ).optional(),
    item: z.string().min(1).describe(
        "The id of a story or a comment (8863), or its " +
            "news.ycombinator.com/item link. A comment gives itself and the " +
            "replies under it.",
    ).optional(),
    limit: z.number().int().min(1).describe(
        "How many rows in one answer, 1 to 1000, the story first. The " +
            "answer's next_cursor gets the next ones. Default 100.",
    ).optional(),
    sort: z.string().describe(
        "The order: thread for replies under their comment, oldest " +
            "first; top for Hacker News' own ranking; newest or oldest by " +
            "time. Default thread.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 42.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Hacker News Thread",
        summary: "Read one Hacker News story with its comments.",
        description:
            "One Hacker News story with every public comment under it: the " +
            "story first (title, link, points, comment count, a poll's " +
            "choices with votes), then the comments with author, whole " +
            "text, parent, depth and reply count. item is an id or a " +
            "news.ycombinator.com/item link; a comment's id gives that " +
            "comment and the replies under it. sort: thread (replies under " +
            "their comment, oldest first), top (thread in Hacker News' " +
            "ranking; it moves with votes, so take it in one call), newest " +
            "or oldest. Threads of any size are read whole; limit 1 to 1000 " +
            "rows a call, next_cursor goes on.",
        docsUrl: "https://crawl4ai.com/tools/hackernews-item",
        categories: ["hackernews"],
        notes: [
            "Rows carry: type, id, parent, depth, author, title, url, text, " +
            "points, comments, choices, created, hn_url.",
            "Give `item`, or `cursor` alone for the next page (the answer's " +
            "`next_cursor`).",
        ],
    },
    endpoint: "/hackernews/item",
    request: { method: "POST", path: "/tools/hackernews-item" },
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
