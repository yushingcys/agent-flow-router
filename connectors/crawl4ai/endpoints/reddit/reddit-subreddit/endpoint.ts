// Mirrors https://api.crawl4ai.com/tools/reddit-subreddit, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { cursorAlone } from "../../../schema/paging.ts";

export const zBody = z.object({
    cursor: z.string().describe(
        "The next_cursor of the page before; send it alone to get the " +
            "next page",
    ).optional(),
    limit: z.number().int().min(1).max(250).describe(
        "`limit` up to 250 a page (rising has about 25 posts in all, as " +
            "Reddit gives). Default 25.",
    ).optional(),
    sort: z.string().describe(
        "`sort` is hot, new, top or rising. Default hot.",
    ).optional(),
    subreddit: z.string().min(1).describe(
        "The subreddit's name, with or without r/ (rust).",
    ).optional(),
    t: z.string().describe(
        "The time window when `sort` is top: hour, day, week, month, " +
            "year or all. Default day.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Subreddit Posts",
        summary: "List the posts of a subreddit by hot, new, top or rising.",
        description:
            "The posts of one subreddit: title, the post's page, what it " +
            "links to, score, comment count, author, time, flair and the " +
            "whole text. `sort` is hot, new, top or rising; `t` is the " +
            "window for top; `next_cursor` gets the next posts. Reads " +
            "Reddit as a logged-out visitor.",
        docsUrl: "https://crawl4ai.com/tools/reddit-subreddit",
        categories: ["reddit"],
        notes: [
            "Rows carry: title, url, link, score, comments, author, " +
            "created, flair, subreddit, id, text.",
            "Give `subreddit`, or `cursor` alone for the next page (the " +
            "answer's `next_cursor`).",
        ],
    },
    endpoint: "/reddit/subreddit",
    request: { method: "POST", path: "/tools/reddit-subreddit" },
    input: { schema: { body: zBody }, toRequest: cursorAlone },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 990 } }),
    },
});
