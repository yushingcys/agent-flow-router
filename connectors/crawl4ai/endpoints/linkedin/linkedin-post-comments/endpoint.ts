// Mirrors https://api.crawl4ai.com/tools/linkedin-post-comments, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    limit: z.number().int().min(1).max(100).describe(
        "`limit` up to 100, LinkedIn's relevance order. Default 20.",
    ).optional(),
    post: z.string().min(1).describe(
        "`post` = the post URL (…-activity-<id>-… or " +
            "…/feed/update/urn:li:activity:<id>, also urn:li:share or " +
            "urn:li:ugcPost) or the urn",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 62.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "LinkedIn Post Comments",
        summary: "Read the most relevant comments on a public LinkedIn post.",
        description:
            "Top-level comments of a public LinkedIn post in LinkedIn's " +
            "relevance order: id, author, profile link, headline, photo, " +
            "text, time, likes and the comment total. A logged-out visitor " +
            "sees about the top 10 comments, without reply counts. A " +
            "missing or hidden post is a free 404.",
        docsUrl: "https://crawl4ai.com/tools/linkedin-post-comments",
        categories: ["linkedin"],
        notes: [
            "Rows carry: comment_id, author, author_url, author_headline, " +
            "author_avatar, text, posted_at, likes, replies, " +
            "total_comments.",
        ],
    },
    endpoint: "/linkedin/post-comments",
    request: { method: "POST", path: "/tools/linkedin-post-comments" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1490 } }),
    },
});
