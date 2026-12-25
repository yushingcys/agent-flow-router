// Mirrors https://api.crawl4ai.com/tools/instagram-comments, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    limit: z.number().int().min(1).max(100).describe(
        "The most comments in one answer, 1 to 100; the answer's " +
            "next_cursor gets the next ones. Default 20.",
    ).optional(),
    post: z.string().min(1).describe(
        "`post` is the post URL, the reel URL or the short code",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Instagram Comments",
        summary: "Read the newest comments of an Instagram post or reel.",
        description:
            "The comments of one public Instagram post or reel, newest " +
            "first, about 20 a page: id, author, verified flag, text, " +
            "likes, time posted and post URL. A post a visitor cannot see " +
            "is a free 404.",
        docsUrl: "https://crawl4ai.com/tools/instagram-comments",
        categories: ["instagram"],
        notes: [
            "Rows carry: id, author, author_verified, text, likes, replies, " +
            "created_at, url.",
        ],
    },
    endpoint: "/instagram/comments",
    request: { method: "POST", path: "/tools/instagram-comments" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 770 } }),
    },
});
