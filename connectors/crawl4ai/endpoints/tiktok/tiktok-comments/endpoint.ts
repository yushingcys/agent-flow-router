// Mirrors https://api.crawl4ai.com/tools/tiktok-comments, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { cursorAlone } from "../../../schema/paging.ts";

export const zBody = z.object({
    cursor: z.string().describe(
        "The next_cursor of the page before; send it alone to get the " +
            "next page",
    ).optional(),
    limit: z.number().int().min(1).describe(
        "`limit` how many comments (default 50, at most 500 a call",
    ).optional(),
    post: z.string().min(1).describe(
        "`post` is the post's URL or its id",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "TikTok Comments",
        summary: "Read the comments on a TikTok video.",
        description: "The top-level comments of one public TikTok post, most " +
            "relevant first (TikTok's pages of about 40, each page by " +
            "time), one row per comment: text, time, likes, reply count, " +
            "the commenter, whether the creator liked it, its language. " +
            "`post` is the post's URL or its id; `limit` how many comments " +
            "(default 50, at most 500 a call; TikTok shows a visitor about " +
            "350 to 450 per post); the answer's `next_cursor`, sent back as " +
            "`cursor`, gets the next comments. About 1 s per 50; when " +
            "TikTok does not answer, a slower second source does. When " +
            "TikTok stops partway, the comments read so far come with a " +
            "cursor.",
        docsUrl: "https://crawl4ai.com/tools/tiktok-comments",
        categories: ["tiktok"],
        notes: [
            "Rows carry: comment_id, post_id, text, created_at, likes, " +
            "replies, author, liked_by_creator, language.",
            "Give `post`, or `cursor` alone for the next page (the answer's " +
            "`next_cursor`).",
            "When the site's own page fails, a second source may answer at " +
            "3 credits a record.",
        ],
    },
    endpoint: "/tiktok/comments",
    request: { method: "POST", path: "/tools/tiktok-comments" },
    input: { schema: { body: zBody }, toRequest: cursorAlone },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 610 } }),
    },
});
