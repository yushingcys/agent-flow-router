// Mirrors https://api.crawl4ai.com/tools/youtube-comments, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { cursorAlone } from "../../../schema/paging.ts";

export const zBody = z.object({
    cursor: z.string().describe(
        "The next_cursor of the page before; send it alone to get the " +
            "next page. It lasts 1 day; after that, or past page 7 when the " +
            "box no longer holds the page's place (also with bypass_cache), " +
            "the call answers 400 cursor_expired: start again without it.",
    ).optional(),
    limit: z.number().int().min(1).max(500).describe(
        "The most comments in one answer, 1 to 500 (a page holds 20), " +
            "in YouTube's top-comments order; the answer's next_cursor gets " +
            "the next ones. A multiple of 20 pages with no repeat; another " +
            "limit can repeat a few comments, as YouTube reorders a page " +
            "asked again. Default 50.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
    video: z.string().min(1).describe(
        "`video` is the watch URL, a youtu.be link or the 11-character id",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "YouTube Comments",
        summary: "Read the top comments of a YouTube video.",
        description: "The top-level comments of one public YouTube video, in " +
            "YouTube's top-comments order, one row per comment: text, " +
            "author, likes, reply count, when it was posted, whether the " +
            "creator hearted or pinned it. `video` is the watch URL, a " +
            "youtu.be link or the 11-character id; `limit` how many " +
            "comments in one answer (default 50, at most 500). 20 comments " +
            "a page, about 0.5 s each; the answer's next_cursor gets the " +
            "next ones, and a next_cursor call costs 0.5 credit less (no " +
            "video page). Comments turned off, or no comment yet: no rows.",
        docsUrl: "https://crawl4ai.com/tools/youtube-comments",
        categories: ["youtube"],
        notes: [
            "Rows carry: comment_id, video_id, text, author, likes, " +
            "replies, published, published_date, hearted_by_creator, " +
            "pinned, url.",
            "Give `video`, or `cursor` alone for the next page (the " +
            "answer's `next_cursor`).",
            "Cost in credits ($0.001 each): 1 credit, plus 0.5 per 20 comments.",
        ],
    },
    endpoint: "/youtube/comments",
    request: { method: "POST", path: "/tools/youtube-comments" },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(50),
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
                    1000 * (1 + 0.5 * Math.ceil(data.input.body.limit / 20)),
                ),
            },
        }),
    },
});
