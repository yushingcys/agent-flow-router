// Mirrors https://api.crawl4ai.com/tools/reddit-post-comments, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { cursorAlone } from "../../../schema/paging.ts";

export const zBody = z.object({
    cursor: z.string().describe(
        "The next_cursor of the page before; send it alone to get the " +
            "next page",
    ).optional(),
    limit: z.number().int().min(1).max(500).describe(
        "`limit` up to 500 rows. Default 100.",
    ).optional(),
    max_replies: z.number().int().describe(
        "The most replies given under one top-level comment, in " +
            "Reddit's order. 0 (the default) means `limit`/4 - 1 (24 at " +
            "`limit` 100), so a page holds 4 or more top-level comments. Up " +
            "to 499, always under `limit`. The row's `replies_left_out` " +
            "counts the replies not given.",
    ).optional(),
    sort: z.string().describe(
        "`sort` top, best, new, controversial or old. Default top.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
    url: z.string().min(1).describe(
        "`url` is the post's link or id",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Reddit Post Comments",
        summary: "Read the comment threads of one Reddit post.",
        description:
            "The comments of one Reddit post, one row per comment: author, " +
            "score, text, depth, time, id and parent. A page is whole " +
            "threads: a top-level comment, then up to `max_replies` of its " +
            "replies. `next_cursor` starts at the next top-level comment; " +
            "`replies_left_out` counts replies not given.",
        docsUrl: "https://crawl4ai.com/tools/reddit-post-comments",
        categories: ["reddit"],
        notes: [
            "Rows carry: author, score, text, depth, created, id, parent, " +
            "url, replies_left_out.",
            "Give `url`, or `cursor` alone for the next page (the answer's " +
            "`next_cursor`).",
            "Cost in credits ($0.001 each): 1 credit for a page of up to " +
            "about 200 comments; 0.5 credit more for each further Reddit " +
            "call: one for each 200 more top-level comments the page reads, " +
            "and one or more for each top-level comment that shows fewer " +
            "than `max_replies` replies while Reddit holds others back (at " +
            "most 20 such calls a run; the cursor reads the rest); 1 credit " +
            "for 25 comments when Reddit's GraphQL API gives no comments; " +
            "0.5 credit more when the run fetches a new visitor token; 3 " +
            "credits a record from the second source.",
        ],
    },
    endpoint: "/reddit/post-comments",
    request: { method: "POST", path: "/tools/reddit-post-comments" },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(100),
            }),
        },
        toRequest: cursorAlone,
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: Math.round(
                    1000 * (0.5 + 0.5 * Math.ceil(data.input.body.limit / 200)),
                ),
            },
        }),
    },
});
