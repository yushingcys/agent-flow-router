// Mirrors https://api.crawl4ai.com/tools/reddit-search, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { cursorAlone } from "../../../schema/paging.ts";

export const zBody = z.object({
    cursor: z.string().describe(
        "The next_cursor of the page before; send it alone to get the " +
            "next page",
    ).optional(),
    details: z.boolean().describe(
        "Also read each post for its link, flair and text (first 100 " +
            "posts, 0.5 credit each). Default false.",
    ).optional(),
    limit: z.number().int().min(1).max(250).describe(
        "`limit` up to 250 a page. Default 25.",
    ).optional(),
    query: z.string().min(1).describe(
        "Words to find posts by.",
    ).optional(),
    sort: z.string().describe(
        "`sort` relevance, hot, top, new or comments. Default relevance.",
    ).optional(),
    subreddit: z.string().describe(
        "Site-wide or in a `subreddit`.",
    ).optional(),
    t: z.string().describe(
        "The time window: hour, day, week, month, year or all. Default all.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Reddit Search",
        summary: "Search Reddit posts site-wide or inside one subreddit.",
        description:
            "Reddit's search results as posts, in Reddit's order: title, " +
            "the post's page, score, comment count, author and time. " +
            "Site-wide or in a `subreddit`. `t` is the window for top; " +
            "`next_cursor` gets the next posts. Link, flair and text are " +
            "null unless `details` is true.",
        docsUrl: "https://crawl4ai.com/tools/reddit-search",
        categories: ["reddit"],
        notes: [
            "Rows carry: title, url, link, score, comments, author, " +
            "created, flair, subreddit, id, text.",
            "Give `query`, or `cursor` alone for the next page (the " +
            "answer's `next_cursor`).",
            "Cost in credits ($0.001 each): 1 credit, plus 0.5 per 7 posts, " +
            "plus 0.5 a post when details are asked.",
        ],
    },
    endpoint: "/reddit/search",
    request: { method: "POST", path: "/tools/reddit-search" },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(25),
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
                    1000 *
                        (1 + 0.5 * Math.ceil(data.input.body.limit / 7) +
                            (data.input.body.details === true
                                ? 0.5 * Math.min(100, data.input.body.limit)
                                : 0)),
                ),
            },
        }),
    },
});
