// Mirrors https://api.crawl4ai.com/tools/reddit-user, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { cursorAlone } from "../../../schema/paging.ts";

export const zBody = z.object({
    cursor: z.string().describe(
        "The next_cursor of the page before; send it alone to get the " +
            "next page",
    ).optional(),
    kind: z.string().describe(
        "posts, comments or both. With both, the posts come first and " +
            "the comments after them, page by page with next_cursor. " +
            "Default posts.",
    ).optional(),
    limit: z.number().int().min(1).max(250).describe(
        "The most posts and comments in one answer. Default 25.",
    ).optional(),
    sort: z.string().describe(
        "`sort` new, hot or top. Default new.",
    ).optional(),
    t: z.string().describe(
        "The time window when `sort` is top: hour, day, week, month, " +
            "year or all. Default all.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
    user: z.string().min(1).describe(
        "`user` is the name, u/name or the profile URL",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Reddit User Activity",
        summary: "Read the posts and comments of one Reddit account.",
        description:
            "What one Reddit account posted and commented, one row per " +
            "item: kind, title (a comment carries its post's title), the " +
            "item's page, subreddit, score, comment count, time and the " +
            "whole text. `kind` picks posts, comments or both; " +
            "`next_cursor` gets the next page.",
        docsUrl: "https://crawl4ai.com/tools/reddit-user",
        categories: ["reddit"],
        notes: [
            "Rows carry: kind, title, url, subreddit, score, comments, " +
            "created, text, id.",
            "Give `user`, or `cursor` alone for the next page (the answer's " +
            "`next_cursor`).",
            "Cost in credits ($0.001 each): 1 credit, plus 0.5 per site " +
            "page read (25 posts or comments).",
        ],
    },
    endpoint: "/reddit/user",
    request: { method: "POST", path: "/tools/reddit-user" },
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
                    1000 * (1 + 0.5 * Math.ceil(data.input.body.limit / 25)),
                ),
            },
        }),
    },
});
