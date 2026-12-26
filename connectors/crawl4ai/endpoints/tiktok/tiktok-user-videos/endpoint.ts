// Mirrors https://api.crawl4ai.com/tools/tiktok-user-videos, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    account: z.string().min(1).describe(
        "`account` is the @handle, the profile URL, or TikTok's secUid " +
            "(MS4wLjABAAAA…, one call less)",
    ),
    cursor: z.string().describe(
        "The answer's `next_cursor`, sent back as `cursor`, gets the " +
            "next videos.",
    ).optional(),
    limit: z.number().int().min(1).describe(
        "`limit` how many videos (default 20, at most 100)",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "TikTok User Videos",
        summary: "List the videos of one TikTok account with their stats.",
        description:
            "The latest videos of one public TikTok account, newest first, " +
            "one row per video: its text and hashtags, when it was posted, " +
            "the author, plays, likes, comments, shares and saves, length, " +
            "cover and sound. `account` is the @handle, the profile URL, or " +
            "TikTok's secUid (MS4wLjABAAAA…, one call less); `limit` how " +
            "many videos (default 20, at most 100); the answer's " +
            "`next_cursor`, sent back as `cursor`, gets the next videos. " +
            "About 1 to 6 s; when TikTok does not answer, a slower second " +
            "source does for a handle (minutes). An unused handle is a free " +
            "404 not_found; a private account gives 0 rows.",
        docsUrl: "https://crawl4ai.com/tools/tiktok-user-videos",
        categories: ["tiktok"],
        notes: [
            "Rows carry: post_id, url, description, hashtags, created_at, " +
            "author, stats, duration_s, cover, music, cursor.",
            "For the next page send the answer's `next_cursor` as `cursor`, " +
            "with the same account.",
        ],
    },
    endpoint: "/tiktok/user-videos",
    request: { method: "POST", path: "/tools/tiktok-user-videos" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1400 } }),
    },
});
